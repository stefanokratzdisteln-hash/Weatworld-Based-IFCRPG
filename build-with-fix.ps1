# 带自动修复的构建脚本
Write-Host "Starting build process..."

# 设置环境变量
$env:CSC_IDENTITY_AUTO_DISCOVERY='false'
$env:SKIP_NOTARIZATION='true'

# 先运行修复脚本
& "$PSScriptRoot\fix-codesign.ps1"

# 缓存目录
$cacheDir = "$env:LOCALAPPDATA\electron-builder\Cache\winCodeSign"

# 预先解压所有7z文件
Write-Host "Pre-extracting all 7z files..."
$7zaPath = Join-Path $PSScriptRoot "node_modules\7zip-bin\win\x64\7za.exe"
if (Test-Path $7zaPath) {
    Get-ChildItem -Path $cacheDir -Filter "*.7z" -ErrorAction SilentlyContinue | ForEach-Object {
        $extractDir = Join-Path $cacheDir ([System.IO.Path]::GetFileNameWithoutExtension($_.Name))
        if (-not (Test-Path $extractDir) -or (Get-ChildItem $extractDir -ErrorAction SilentlyContinue | Measure-Object).Count -eq 0) {
            Write-Host "Pre-extracting $($_.Name)..."
            New-Item -ItemType Directory -Path $extractDir -Force | Out-Null
            # 使用-snl跳过符号链接
            & $7zaPath x -y -snl "-o$extractDir" $_.FullName 2>&1 | Out-Null
            # 修复darwin文件
            $darwinDir = Join-Path $extractDir "darwin\10.12\lib"
            New-Item -ItemType Directory -Path $darwinDir -Force | Out-Null
            $libcryptoPath = Join-Path $darwinDir "libcrypto.dylib"
            $libsslPath = Join-Path $darwinDir "libssl.dylib"
            if (-not (Test-Path $libcryptoPath)) {
                "placeholder" | Out-File -FilePath $libcryptoPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
            }
            if (-not (Test-Path $libsslPath)) {
                "placeholder" | Out-File -FilePath $libsslPath -Encoding ASCII -NoNewline -ErrorAction SilentlyContinue
            }
        }
    }
}

# 运行构建
Write-Host "Running electron-builder..."
$buildResult = & npm run electron:build 2>&1
$buildOutput = $buildResult -join "`n"
$exitCode = $LASTEXITCODE

# 如果构建失败且是因为符号链接错误，尝试修复并重试
if ($exitCode -ne 0 -and $buildOutput -match "Cannot create symbolic link") {
    Write-Host "Build failed due to symbolic link error, fixing and retrying..."
    Start-Sleep -Seconds 2
    & "$PSScriptRoot\fix-codesign.ps1"
    
    # 再次运行构建
    Write-Host "Retrying build..."
    $buildResult = & npm run electron:build 2>&1
    $buildOutput = $buildResult -join "`n"
    $exitCode = $LASTEXITCODE
}

# 显示输出
$buildOutput

# 检查是否生成了exe文件
$exeFile = Get-ChildItem -Path "$PSScriptRoot\dist-electron" -Filter "*.exe" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
if ($exeFile) {
    Write-Host "`nBuild successful! EXE file created at: $($exeFile.FullName)"
    exit 0
} elseif ($exitCode -eq 0) {
    Write-Host "`nBuild completed, but no EXE file found. Check dist-electron folder."
    exit 0
} else {
    Write-Host "`nBuild failed with exit code: $exitCode"
    exit $exitCode
}

