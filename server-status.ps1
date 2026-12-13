Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[Windows.Forms.Application]::EnableVisualStyles()
$form=New-Object Windows.Forms.Form
$form.Text='Digital • Статус сервера'
$form.StartPosition='CenterScreen'
$form.ClientSize=New-Object Drawing.Size(390,490)
$form.FormBorderStyle='FixedSingle'
$form.MaximizeBox=$false
$form.BackColor=[Drawing.ColorTranslator]::FromHtml('#142b27')
function Add-StatusLine($top,$size,$text){
 $label=New-Object Windows.Forms.Label
 $label.SetBounds(0,$top,390,34)
 $label.Font=New-Object Drawing.Font('Segoe UI',$size)
 $label.TextAlign='MiddleCenter'
 $label.ForeColor=[Drawing.Color]::White
 $label.Text=$text
 $form.Controls.Add($label)
 return $label
}
$localLine=Add-StatusLine 12 16 'Проверяю сервер…'
$wifiLine=Add-StatusLine 50 11 'Проверяю Wi-Fi…'
$address=Add-StatusLine 83 13 'http://192.168.1.68:3189'
$qr=New-Object Windows.Forms.PictureBox
$qr.SetBounds(63,125,264,264)
$qr.SizeMode='Zoom'
$qr.Image=[Drawing.Image]::FromFile((Join-Path $PSScriptRoot '.data\wifi.png'))
$form.Controls.Add($qr)
$stamp=Add-StatusLine 397 10 ''
$note=Add-StatusLine 440 10 'Закрытие окна не останавливает сервер'
$note.ForeColor=[Drawing.Color]::Silver
function Start-StatusProbe($ip){
 $start=New-Object Diagnostics.ProcessStartInfo
 $start.FileName="$env:SystemRoot\System32\curl.exe"
 $start.Arguments="-q --noproxy * --interface $ip --max-time 2 -fsS -o NUL http://${ip}:3189/api"
 $start.CreateNoWindow=$true
 $start.UseShellExecute=$false
 return [Diagnostics.Process]::Start($start)
}
$timer=New-Object Windows.Forms.Timer
$timer.Interval=250
$script:next=[datetime]::MinValue
$timer.Add_Tick({
 if($script:pc){
  if(!$script:pc.HasExited -or !$script:lan.HasExited){return}
  $up=$script:pc.ExitCode -eq 0
  $wifi=$script:lan.ExitCode -eq 0
  $localLine.Text=if($up){'●  Сервер работает'}else{'●  Сервер недоступен'}
  $form.Text=$localLine.Text+' • Digital'
  $localLine.ForeColor=if($up){[Drawing.Color]::GreenYellow}else{[Drawing.Color]::Salmon}
  $wifiLine.Text=if($wifi){'Wi-Fi  •  сайт отвечает'}else{'Wi-Fi  •  сайт не отвечает'}
  $wifiLine.ForeColor=if($wifi){[Drawing.Color]::GreenYellow}else{[Drawing.Color]::Salmon}
  $qr.Visible=$wifi
  $stamp.Text='Последняя проверка  '+(Get-Date -Format HH:mm:ss)
  if(!$script:logged){[IO.File]::WriteAllText((Join-Path $PSScriptRoot ".data/status-start.txt"),"$($form.Visible) $($form.Text) $($wifiLine.Text)");$script:logged=$true}
  $script:pc.Dispose()
  $script:lan.Dispose()
  $script:pc=$null
 }
 if([datetime]::Now -ge $script:next){
  $script:pc=Start-StatusProbe '127.0.0.1'
  $script:lan=Start-StatusProbe '192.168.1.68'
  $script:next=[datetime]::Now.AddSeconds(5)
 }
})
$form.Add_Shown({$form.Activate()})
$timer.Start()
[Windows.Forms.Application]::Run($form)
$timer.Dispose()
$qr.Image.Dispose()
