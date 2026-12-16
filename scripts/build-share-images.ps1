Add-Type -AssemblyName System.Drawing
$root=Split-Path -Parent $PSScriptRoot
$out=Join-Path $root 'public\images'
[IO.Directory]::CreateDirectory($out) | Out-Null
function Text($g,$text,$size,$x,$y,$color='#F0F5F1',$bold=$false){
 $style=if($bold){[Drawing.FontStyle]::Bold}else{[Drawing.FontStyle]::Regular}
 $font=[Drawing.Font]::new('Segoe UI',$size,$style,[Drawing.GraphicsUnit]::Pixel)
 $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 $g.DrawString($text,$font,$brush,[float]$x,[float]$y)
 $font.Dispose();$brush.Dispose()
}
function Box($g,$x,$y,$w,$h,$color){$brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color));$g.FillRectangle($brush,$x,$y,$w,$h);$brush.Dispose()}
foreach($kind in @('pin','og')){
 $w=if($kind -eq 'pin'){1000}else{1200};$h=if($kind -eq 'pin'){1500}else{630}
 $bmp=[Drawing.Bitmap]::new($w,$h);$g=[Drawing.Graphics]::FromImage($bmp)
 $g.Clear([Drawing.ColorTranslator]::FromHtml('#080C0A'));$g.SmoothingMode='AntiAlias';$g.TextRenderingHint='AntiAliasGridFit'
 Box $g 64 65 58 62 '#B9F0CE';Text $g 'E' 43 77 67 '#0B2114' $true;Text $g 'Etiquettea' 32 140 76 '#EDF2EE' $true
 if($kind -eq 'pin'){
  Text $g 'DINNER BILL CALCULATOR' 22 64 190 '#94B6A1' $true
  Text $g 'Shared dinner.' 76 58 255 '#F0F5F1' $true
  Text $g 'Separate drinks.' 76 58 347 '#B9F0CE' $true
  Text $g 'Split it to the cent.' 42 63 465 '#CBD9D0'
  Box $g 64 584 872 480 '#142219'
  Text $g 'A FOUR-PERSON EXAMPLE' 22 94 616 '#94B6A1' $true
  Text $g 'Food: $140 shared by 4' 32 94 673
  Text $g 'Drinks: $60 shared by 3' 32 94 727
  Text $g 'Illustrative tax 10% + pre-tax tip 20%' 25 94 788 '#A6BEAF'
  Text $g '1 without drinks' 28 94 870
  Text $g '$45.50' 42 688 855 '#B9F0CE' $true
  Text $g '3 sharing drinks' 28 94 951
  Text $g '$71.50 each' 35 640 945 '#B9F0CE' $true
  Text $g 'Free calculator. No sign-up.' 33 64 1132 '#F0F5F1' $true
  Text $g 'Inputs stay in your browser.' 28 64 1185 '#A6BEAF'
  Box $g 64 1272 872 94 '#B9F0CE'
  Text $g 'etiquettea.com/tools/split-bill' 34 105 1292 '#0B2114' $true
  Text $g 'Example rates, not tipping or tax advice.' 22 64 1415 '#94B6A1'
 }else{
  Text $g 'Shared dinner.' 70 57 175 '#F0F5F1' $true
  Text $g 'Separate drinks.' 70 57 264 '#B9F0CE' $true
  Text $g 'Free dinner bill calculator' 33 64 385 '#CBD9D0'
  Text $g 'Food + drinks + tax + tip' 27 64 444 '#A6BEAF'
  Box $g 805 169 331 305 '#142219'
  Text $g 'SPLIT THE CHECK' 20 835 198 '#94B6A1' $true
  Text $g 'Exact to the cent' 27 835 253 '#F0F5F1' $true
  Text $g 'No sign-up' 25 835 319 '#CBD9D0'
  Text $g 'Browser-only inputs' 23 835 373 '#CBD9D0'
  Text $g 'etiquettea.com/tools/split-bill' 29 64 547 '#B9F0CE' $true
 }
 $file=if($kind -eq 'pin'){'dinner-bill-pin.png'}else{'dinner-bill-social.png'}
 $bmp.Save((Join-Path $out $file),[Drawing.Imaging.ImageFormat]::Png);$g.Dispose();$bmp.Dispose()
}
Get-Item -LiteralPath (Join-Path $out 'dinner-bill-pin.png'),(Join-Path $out 'dinner-bill-social.png') | Select-Object Name,Length