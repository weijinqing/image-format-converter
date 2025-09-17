import { useState, useRef } from 'react'
import './App.css'

function App() {
  // 文件状态管理
  const [files, setFiles] = useState([])
  const [convertedFiles, setConvertedFiles] = useState([])
  const [isConverting, setIsConverting] = useState(false)
  const [conversionProgress, setConversionProgress] = useState(0)
  const [selectedFormat, setSelectedFormat] = useState('png')
  const fileInputRef = useRef(null)

  // 支持的目标格式列表
  const supportedFormats = [
    { value: 'png', label: 'PNG' },
    { value: 'jpeg', label: 'JPEG' },
    { value: 'webp', label: 'WebP' },
    { value: 'avif', label: 'AVIF' },
    { value: 'bmp', label: 'BMP' }
  ]

  /**
   * 处理文件选择
   * @param {Event} event - 文件选择事件
   */
  const handleFileSelect = (event) => {
    const newFiles = Array.from(event.target.files)
    setFiles(newFiles)
    setConvertedFiles([])
    setConversionProgress(0)
  }

  /**
   * 处理拖放文件
   * @param {Event} event - 拖放事件
   */
  const handleDrop = (event) => {
    event.preventDefault()
    const newFiles = Array.from(event.dataTransfer.files)
    setFiles(newFiles)
    setConvertedFiles([])
    setConversionProgress(0)
  }

  /**
   * 防止默认拖放行为
   * @param {Event} event - 拖放事件
   */
  const handleDragOver = (event) => {
    event.preventDefault()
  }

  /**
   * 开始转换图片
   */
  const startConversion = async () => {
    if (files.length === 0) {
      alert('请先选择图片文件')
      return
    }

    setIsConverting(true)
    setConversionProgress(0)
    const newConvertedFiles = []

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const convertedFile = await convertImage(file, selectedFormat)
        newConvertedFiles.push(convertedFile)
        setConversionProgress(Math.round(((i + 1) / files.length) * 100))
      }
      setConvertedFiles(newConvertedFiles)
    } catch (error) {
      console.error('转换失败:', error)
      alert('转换过程中出现错误')
    } finally {
      setIsConverting(false)
    }
  }

  /**
   * 转换单个图片文件
   * @param {File} file - 源图片文件
   * @param {string} targetFormat - 目标格式
   * @returns {Promise<File>} - 转换后的文件
   */
  const convertImage = (file, targetFormat) => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      const img = new Image()
      const reader = new FileReader()

      reader.onload = (e) => {
        img.src = e.target.result
        img.onload = () => {
          // 设置canvas尺寸
          canvas.width = img.width
          canvas.height = img.height
          
          // 绘制图片到canvas
          ctx.drawImage(img, 0, 0)
          
          // 转换为目标格式
          canvas.toBlob((blob) => {
            if (!blob) {
              reject(new Error('转换失败'))
              return
            }
            
            const fileName = `${file.name.split('.').slice(0, -1).join('.')}.${targetFormat}`
            const convertedFile = new File([blob], fileName, { type: `image/${targetFormat}` })
            resolve(convertedFile)
          }, `image/${targetFormat}`)
        }
        
        img.onerror = () => {
          reject(new Error('无法加载图片'))
        }
      }
      
      reader.onerror = () => {
        reject(new Error('文件读取失败'))
      }
      
      reader.readAsDataURL(file)
    })
  }

  /**
   * 下载单个转换后的文件
   * @param {File} file - 要下载的文件
   */
  const downloadFile = (file) => {
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = url
    a.download = file.name
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  /**
   * 批量下载所有转换后的文件
   */
  const downloadAllFiles = () => {
    convertedFiles.forEach(file => downloadFile(file))
  }

  /**
   * 移除选定的文件
   * @param {number} index - 文件索引
   */
  const removeFile = (index) => {
    const newFiles = [...files]
    newFiles.splice(index, 1)
    setFiles(newFiles)
    if (newFiles.length === 0) {
      setConvertedFiles([])
      setConversionProgress(0)
    }
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>批量图片格式转换工具</h1>
        <p>简单、高效地将您的图片转换为所需格式</p>
      </div>
      
      <div className="main-content">
        {/* 文件上传区域 */}
        <div 
          className="file-drop-area"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
          {files.length === 0 ? (
            <div className="drop-message">
              <div className="upload-icon">📁</div>
              <p>点击或拖拽图片文件到此处</p>
              <p className="subtext">支持JPG、PNG、GIF、WebP等常见图片格式</p>
            </div>
          ) : (
            <div className="file-list">
              <p>已选择 {files.length} 个文件</p>
              <div className="selected-files">
                {files.map((file, index) => (
                  <div key={index} className="file-item">
                    <span>{file.name}</span>
                    <button 
                      className="remove-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFile(index)
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* 转换设置和控制区域 */}
        {files.length > 0 && (
          <div className="conversion-controls">
            <div className="format-selector">
              <label htmlFor="format">选择目标格式：</label>
              <select
                id="format"
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                disabled={isConverting}
              >
                {supportedFormats.map((format) => (
                  <option key={format.value} value={format.value}>
                    {format.label}
                  </option>
                ))}
              </select>
            </div>
            
            <button 
              className="convert-btn"
              onClick={startConversion}
              disabled={isConverting}
            >
              {isConverting ? '转换中...' : '开始转换'}
            </button>
          </div>
        )}
        
        {/* 转换进度条 */}
        {isConverting && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${conversionProgress}%` }}
              ></div>
            </div>
            <p className="progress-text">{conversionProgress}%</p>
          </div>
        )}
        
        {/* 转换结果区域 */}
        {convertedFiles.length > 0 && (
          <div className="conversion-results">
            <h3>转换完成 ({convertedFiles.length} 个文件)</h3>
            <button className="download-all-btn" onClick={downloadAllFiles}>
              全部下载
            </button>
            <div className="result-files">
              {convertedFiles.map((file, index) => (
                <div key={index} className="result-item">
                  <span>{file.name}</span>
                  <button 
                    className="download-btn"
                    onClick={() => downloadFile(file)}
                  >
                    下载
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* 页脚 */}
      <div className="app-footer">
        <p>© 2023 批量图片格式转换工具 - 安全、免费、高效</p>
      </div>
    </div>
  )
}

export default App