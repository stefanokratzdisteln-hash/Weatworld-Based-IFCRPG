# 修复代码签名工具解压问题的脚本
$cacheDir = "$env:LOCALAPPDATA\electron-builder\Cache\winCodeSign"

# 查找所有7z文件并尝试解压（跳过符号链接）
Get-ChildItem -Path $cacheDir -Filter "*.7z" -ErrorAction SilentlyContinue | ForEach-Object {
    $extractDir = Join-Path $cacheDir ([System.IO.Path]::GetFileNameWithoutExtension($_.Name))
    
    # 如果目录不存在或为空，尝试解压
    if (-not (Test-Path $extractDir) -or (Get-ChildItem $extractDir -ErrorAction SilentlyContinue | Measure-Object).Count -eq 0) {
        Write-Host "Extracting $($_.Name) to $extractDir"
        New-Item -ItemType Directory -Path $extractDir -Force | Out-Null
        
        # 使用7-Zip解压，跳过符号链接
        $7zaPath = Join-Path $PSScriptRoot "node_modules\7zip-bin\win\x64\7za.exe"
        if (Test-Path $7zaPath) {
            # 使用-snl参数跳过符号链接，-y自动确认
            $output = & $7zaPath x -y -snl "-o$extractDir" $_.FullName 2>&1
            # 检查是否有严重错误（除了符号链接错误）
            $hasRealError = $output | Where-Object { $_ -match "ERROR" -and $_ -notmatch "symbolic link" }
            if ($hasRealError) {
                Write-Host "Warning: Some errors occurred during extraction"
            }
        }
        
        # 手动创建darwin库文件（作为普通文件，而不是符号链接）
        $darwinDir = Join-Path $extractDir "darwin\10.12\lib"
        New-Item -ItemType Directory -Path $darwinDir -Force | Out-Null
        
        $libcryptoPath = Join-Path $darwinDir "libcrypto.dylib"
        $libsslPath = Join-Path $darwinDir "libssl.dylib"
        
        # 如果文件不存在或者是符号链接，创建占位符文件
        if (-not (Test-Path $libcryptoPath) -or (Get-Item $libcryptoPath -ErrorAction SilentlyContinue).LinkType -eq "SymbolicLink") {
            # 如果是符号链接，先删除
            if (Test-Path $libcryptoPath) {
                Remove-Item $libcryptoPath -Force -ErrorAction SilentlyContinue
            }
            # 创建普通文件
            "placeholder" | Out-File -FilePath $libcryptoPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
        }
        
        if (-not (Test-Path $libsslPath) -or (Get-Item $libsslPath -ErrorAction SilentlyContinue).LinkType -eq "SymbolicLink") {
            # 如果是符号链接，先删除
            if (Test-Path $libsslPath) {
                Remove-Item $libsslPath -Force -ErrorAction SilentlyContinue
            }
            # 创建普通文件
            "placeholder" | Out-File -FilePath $libsslPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
        }
    } else {
        # 即使目录存在，也检查并修复符号链接问题
        $darwinDir = Join-Path $extractDir "darwin\10.12\lib"
        if (Test-Path $darwinDir) {
            $libcryptoPath = Join-Path $darwinDir "libcrypto.dylib"
            $libsslPath = Join-Path $darwinDir "libssl.dylib"
            
            # 检查并修复符号链接
            if (Test-Path $libcryptoPath) {
                try {
                    $item = Get-Item $libcryptoPath -Force -ErrorAction Stop
                    if ($item.LinkType -eq "SymbolicLink") {
                        Remove-Item $libcryptoPath -Force -ErrorAction SilentlyContinue
                        "placeholder" | Out-File -FilePath $libcryptoPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
                    }
                } catch {
                    # 如果无法读取，可能是符号链接，尝试删除并创建新文件
                    Remove-Item $libcryptoPath -Force -ErrorAction SilentlyContinue
                    "placeholder" | Out-File -FilePath $libcryptoPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
                }
            }
            
            if (Test-Path $libsslPath) {
                try {
                    $item = Get-Item $libsslPath -Force -ErrorAction Stop
                    if ($item.LinkType -eq "SymbolicLink") {
                        Remove-Item $libsslPath -Force -ErrorAction SilentlyContinue
                        "placeholder" | Out-File -FilePath $libsslPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
                    }
                } catch {
                    # 如果无法读取，可能是符号链接，尝试删除并创建新文件
                    Remove-Item $libsslPath -Force -ErrorAction SilentlyContinue
                    "placeholder" | Out-File -FilePath $libsslPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
                }
            }
        }
    }
}

Write-Host "Code sign cache fixed!"

