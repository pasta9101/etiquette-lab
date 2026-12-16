Add-Type -AssemblyName System.Drawing
$root=Split-Path -Parent $PSScriptRoot
$out=Join-Path $root 'public\images\homepage-driving-pin.png'
function Text($g,$text,$size,$x,$y,$color='#F0F5F1',$bold=$false){
 $style=if($bold){[Drawing.FontStyle]::Bold}else{[Drawing.FontStyle]::Regular}
 $font=[Drawing.Font]::new('Segoe UI',$size,$style,[Drawing.GraphicsUnit]::Pixel)
 $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 $g.DrawString($text,$font,$brush,[float]$x,[float]$y);$font.Dispose();$brush.Dispose()
}
function Box($g,$x,$y,$w,$h,$color){$brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color));$g.FillRectangle($brush,$x,$y,$w,$h);$brush.Dispose()}
$bmp=[Drawing.Bitmap]::new(1000,1500);$g=[Drawing.Graphics]::FromImage($bmp)
$g.Clear([Drawing.ColorTranslator]::FromHtml('#080C0A'));$g.SmoothingMode='AntiAlias';$g.TextRenderingHint='AntiAliasGridFit'
Box $g 64 65 58 62 '#B9F0CE';Text $g 'E' 43 77 67 '#0B2114' $true;Text $g 'Etiquettea' 32 140 76 '#EDF2EE' $true
Text $g 'DRIVING ETIQUETTE' 23 64 190 '#94B6A1' $true
Text $g 'At the speed limit' 69 58 253 '#F0F5F1' $true
Text $g 'in the left lane.' 69 58 338 '#F0F5F1' $true
Text $g 'Should you' 82 58 444 '#B9F0CE' $true
Text $g 'move over?' 82 58 539 '#B9F0CE' $true
Text $g 'Your pass is over. The right lane is clear.' 29 64 674 '#CBD9D0'
Text $g 'A faster car is approaching from behind.' 29 64 720 '#CBD9D0'
Text $g 'CHOOSE ONE. SUBMIT. SEE THE RESULTS.' 20 64 792 '#94B6A1' $true
$rows=@(@('A','Move right when it is safe'),@('B','Stay: I am at the speed limit'),@('C','It depends on signs and conditions'),@('D','Other'))
for($i=0;$i -lt $rows.Count;$i++){
 $y=845+$i*103;Box $g 64 $y 872 83 '#142219';Text $g $rows[$i][0] 29 88 ($y+20) '#B9F0CE' $true;Text $g $rows[$i][1] 28 150 ($y+20) '#EDF2EE'
}
Box $g 64 1301 872 90 '#B9F0CE';Text $g 'Vote at etiquettea.com' 40 253 1318 '#0B2114' $true
Text $g 'Opinion poll. State lane-use laws vary.' 23 64 1433 '#94B6A1'
$bmp.Save($out,[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose()
Get-Item -LiteralPath $out | Select-Object Name,Length