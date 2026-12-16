Add-Type -AssemblyName System.Drawing
$root=Split-Path -Parent $PSScriptRoot
$out=Join-Path $root 'public\images'
function Text($g,$text,$size,$x,$y,$color='#F0F5F1',$bold=$false){$style=if($bold){[Drawing.FontStyle]::Bold}else{[Drawing.FontStyle]::Regular};$f=[Drawing.Font]::new('Segoe UI',$size,$style,[Drawing.GraphicsUnit]::Pixel);$b=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color));$g.DrawString($text,$f,$b,[float]$x,[float]$y);$f.Dispose();$b.Dispose()}
function Box($g,$x,$y,$w,$h,$color){$b=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color));$g.FillRectangle($b,$x,$y,$w,$h);$b.Dispose()}
foreach($kind in @('pin','social')){
 $w=if($kind -eq 'pin'){1000}else{1200};$h=if($kind -eq 'pin'){1500}else{630}
 $bmp=[Drawing.Bitmap]::new($w,$h);$g=[Drawing.Graphics]::FromImage($bmp);$g.Clear([Drawing.ColorTranslator]::FromHtml('#080C0A'));$g.SmoothingMode='AntiAlias';$g.TextRenderingHint='AntiAliasGridFit'
 Box $g 64 65 58 62 '#B9F0CE';Text $g 'E' 43 77 67 '#0B2114' $true;Text $g 'Etiquettea' 32 140 76 '#EDF2EE' $true
 if($kind -eq 'pin'){
  Text $g 'WALKING ETIQUETTE' 23 64 190 '#94B6A1' $true
  Text $g 'Left, middle,' 93 58 274 '#F0F5F1' $true
  Text $g 'or right?' 104 58 390 '#B9F0CE' $true
  Text $g 'Where do you usually walk?' 43 64 552 '#CBD9D0'
  Text $g 'Hallways. Stations. Sidewalks.' 31 64 653 '#A6BEAF'
  Text $g 'Bus aisles. Shared walking spaces.' 31 64 700 '#A6BEAF'
  Text $g 'CHOOSE ONE. SUBMIT. COMPARE RESPONSES.' 20 64 791 '#94B6A1' $true
  $rows=@(@('A','On the left'),@('B','In the middle'),@('C','On the right'),@('D','Other'))
  for($i=0;$i -lt $rows.Count;$i++){$y=843+$i*103;Box $g 64 $y 872 83 '#142219';Text $g $rows[$i][0] 29 88 ($y+20) '#B9F0CE' $true;Text $g $rows[$i][1] 31 151 ($y+16) '#EDF2EE'}
  Box $g 64 1301 872 90 '#B9F0CE';Text $g 'Vote at etiquettea.com' 40 253 1318 '#0B2114' $true
  Text $g 'With room to choose and no directional arrows.' 23 64 1433 '#94B6A1'
 }else{
  Text $g 'WALKING ETIQUETTE' 21 64 183 '#94B6A1' $true
  Text $g 'Left, middle, or right?' 76 58 239 '#B9F0CE' $true
  Text $g 'Where do you usually walk?' 41 64 349 '#EDF2EE'
  Text $g 'Hallways, stations, sidewalks and bus aisles.' 29 64 433 '#A6BEAF'
  Text $g 'Choose one. Submit. Compare responses.' 26 64 536 '#B9F0CE' $true
 }
 $file=if($kind -eq 'pin'){'walking-side-pin.png'}else{'walking-side-social.png'};$bmp.Save((Join-Path $out $file),[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose()
}
Get-Item -LiteralPath (Join-Path $out 'walking-side-pin.png'),(Join-Path $out 'walking-side-social.png') | Select-Object Name,Length