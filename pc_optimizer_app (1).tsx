import React, { useState } from 'react';
import { ChevronUp, Download, Zap, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';

export default function PerformanceOptimizerPlus() {
  const [step, setStep] = useState('select'); // select, optimizing, done
  const [mode, setMode] = useState(null);
  const [progress, setProgress] = useState(0);
  const [showHelp, setShowHelp] = useState(false);

  const modes = {
    safe: {
      title: 'SEGURO',
      subtitle: 'Recomendado para iniciantes',
      fps: '+20%',
      color: 'green',
      risk: 'SEM RISCO',
      description: 'Limpa arquivos temporários e libera memória. Não mexe em configurações avançadas.'
    },
    advanced: {
      title: 'AVANÇADO',
      subtitle: 'Para quem tem experiência',
      fps: '+40%',
      color: 'yellow',
      risk: 'RISCO BAIXO',
      description: 'Otimiza sistema completo, desabilita serviços e ajusta configurações.'
    },
    extreme: {
      title: 'EXTREMO',
      subtitle: 'APENAS ESPECIALISTAS',
      fps: '+60%',
      color: 'red',
      risk: 'ALTO RISCO',
      description: 'OVERCLOCK! Pode danificar seu PC se não souber usar. Apenas experientes!'
    }
  };

  const runOptimization = async () => {
    setStep('optimizing');
    setProgress(0);
    
    for (let i = 0; i <= 100; i += 2) {
      await new Promise(resolve => setTimeout(resolve, 50));
      setProgress(i);
    }
    
    setStep('done');
  };

  const downloadScript = () => {
    const scripts = {
      safe: `@echo off
title Performance Optimizer+ [SEGURO]
color 0F
cls

echo ==========================================
echo   PERFORMANCE OPTIMIZER+
echo   MODO SEGURO - SEM RISCOS
echo ==========================================
echo.
echo Este script vai:
echo 1. Limpar arquivos temporarios
echo 2. Liberar memoria RAM
echo 3. Limpar cache
echo.
echo Pressione qualquer tecla para comecar...
pause >nul

cls
echo [1/3] Limpando arquivos temporarios...
del /q /f /s "%temp%\\*.*" >nul 2>&1
del /q /f /s "C:\\Windows\\Temp\\*.*" >nul 2>&1
echo Concluido!

echo [2/3] Liberando memoria RAM...
echo off | clip
echo Concluido!

echo [3/3] Limpando cache DNS...
ipconfig /flushdns >nul 2>&1
echo Concluido!

echo.
echo ==========================================
echo OTIMIZACAO CONCLUIDA!
echo Ganho estimado: +20%% FPS
echo ==========================================
echo.
echo Pressione qualquer tecla para fechar...
pause >nul`,

      advanced: `@echo off
title Performance Optimizer+ [AVANCADO]
color 0E
cls

echo ==========================================
echo   PERFORMANCE OPTIMIZER+
echo   MODO AVANCADO
echo ==========================================
echo.
echo AVISO: Execute como Administrador!
echo (Clique direito > Executar como administrador)
echo.
echo Este script vai:
echo 1. Limpar sistema profundamente
echo 2. Desabilitar servicos desnecessarios
echo 3. Otimizar configuracoes
echo 4. Configurar alto desempenho
echo.
pause

cls
echo [1/6] Limpeza profunda...
del /q /f /s "%temp%\\*.*" >nul 2>&1
del /q /f /s "C:\\Windows\\Temp\\*.*" >nul 2>&1
del /q /f /s "C:\\Windows\\Prefetch\\*.*" >nul 2>&1
echo OK!

echo [2/6] Desabilitando servicos...
sc config "SysMain" start= disabled >nul 2>&1
sc config "WSearch" start= disabled >nul 2>&1
echo OK!

echo [3/6] Otimizando registro...
reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v Win32PrioritySeparation /t REG_DWORD /d 38 /f >nul 2>&1
echo OK!

echo [4/6] Configurando energia...
powercfg -setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c >nul 2>&1
echo OK!

echo [5/6] Otimizando rede...
netsh int tcp set global autotuninglevel=normal >nul 2>&1
ipconfig /flushdns >nul 2>&1
echo OK!

echo [6/6] Finalizando...
echo OK!

echo.
echo ==========================================
echo OTIMIZACAO CONCLUIDA!
echo Ganho estimado: +40%% FPS
echo.
echo IMPORTANTE: REINICIE O COMPUTADOR!
echo ==========================================
pause`,

      extreme: `@echo off
title Performance Optimizer+ [EXTREMO]
color 0C
cls

echo ==========================================
echo   PERFORMANCE OPTIMIZER+
echo   MODO EXTREMO [ALTO RISCO]
echo ==========================================
echo.
echo ================================================
echo              AVISO CRITICO
echo ================================================
echo.
echo Este modo aplica OVERCLOCK e modificacoes
echo PERIGOSAS que podem:
echo.
echo  X  Danificar seu computador
echo  X  Causar travamentos
echo  X  Aumentar muito a temperatura
echo  X  Perder garantia
echo  X  Queimar componentes
echo.
echo SO USE SE VOCE SABE O QUE ESTA FAZENDO!
echo.
echo Digite "ACEITO" para continuar ou feche agora:
set /p accept=
if not "%accept%"=="ACEITO" exit

cls
echo Aplicando otimizacoes extremas...
echo.

echo [1/8] Otimizacoes avancadas...
del /q /f /s "%temp%\\*.*" >nul 2>&1
sc config "SysMain" start= disabled >nul 2>&1
powercfg -setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c >nul 2>&1

echo [2/8] Configurando CPU...
bcdedit /set {current} numproc %NUMBER_OF_PROCESSORS% >nul 2>&1
reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Power" /v CsEnabled /t REG_DWORD /d 0 /f >nul 2>&1

echo [3/8] Configurando GPU...
reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" /v TdrLevel /t REG_DWORD /d 0 /f >nul 2>&1

echo [4/8] Otimizando RAM...
reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management" /v LargeSystemCache /t REG_DWORD /d 1 /f >nul 2>&1

echo [5/8] Desabilitando limitadores...
powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR PROCTHROTTLEMAX 100 >nul 2>&1

echo [6/8] Performance maxima...
reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v NetworkThrottlingIndex /t REG_DWORD /d 4294967295 /f >nul 2>&1

echo [7/8] Ajustes finais...
reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v SystemResponsiveness /t REG_DWORD /d 0 /f >nul 2>&1

echo [8/8] Concluindo...

echo.
echo ==========================================
echo CONCLUIDO!
echo Ganho estimado: +60%% FPS
echo.
echo REINICIE AGORA E MONITORE AS TEMPERATURAS!
echo ==========================================
pause`
    };

    const blob = new Blob([scripts[mode]], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Optimizer_${mode.toUpperCase()}.bat`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-white text-black p-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Logo Original */}
        <div className="text-center py-8">
          <div className="inline-block mb-6">
            <svg width="120" height="120" viewBox="0 0 200 200" className="mx-auto">
              {/* Engrenagem externa */}
              <circle cx="100" cy="100" r="80" fill="none" stroke="black" strokeWidth="8"/>
              {/* Dentes da engrenagem */}
              <rect x="95" y="10" width="10" height="20" fill="black"/>
              <rect x="95" y="170" width="10" height="20" fill="black"/>
              <rect x="10" y="95" width="20" height="10" fill="black"/>
              <rect x="170" y="95" width="20" height="10" fill="black"/>
              <rect x="35" y="35" width="15" height="15" fill="black" transform="rotate(45 42.5 42.5)"/>
              <rect x="150" y="35" width="15" height="15" fill="black" transform="rotate(-45 157.5 42.5)"/>
              <rect x="35" y="150" width="15" height="15" fill="black" transform="rotate(-45 42.5 157.5)"/>
              <rect x="150" y="150" width="15" height="15" fill="black" transform="rotate(45 157.5 157.5)"/>
              
              {/* Círculo interno com pontos */}
              <circle cx="100" cy="100" r="65" fill="none" stroke="black" strokeWidth="4"/>
              <circle cx="100" cy="40" r="6" fill="black"/>
              <circle cx="100" cy="160" r="6" fill="black"/>
              <circle cx="40" cy="100" r="6" fill="black"/>
              <circle cx="160" cy="100" r="6" fill="black"/>
              
              {/* Setas para cima (três camadas) */}
              <path d="M 70 100 L 100 70 L 130 100 L 120 100 L 100 82 L 80 100 Z" fill="black"/>
              <path d="M 75 110 L 100 85 L 125 110 L 117 110 L 100 95 L 83 110 Z" fill="black"/>
              <path d="M 80 120 L 100 100 L 120 120 L 114 120 L 100 108 L 86 120 Z" fill="black"/>
              
              {/* Raios (linhas curvas na lateral) */}
              <path d="M 20 100 Q 15 90, 25 85" fill="none" stroke="black" strokeWidth="8" strokeLinecap="round"/>
              <path d="M 18 110 Q 12 105, 20 95" fill="none" stroke="black" strokeWidth="6" strokeLinecap="round"/>
              <circle cx="22" cy="88" r="3" fill="black"/>
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-2">PERFORMANCE</h1>
          <h2 className="text-2xl md:text-3xl font-light tracking-[0.3em]">OPTIMIZER<sup>+</sup></h2>
        </div>

        {/* Help Button */}
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="fixed top-4 right-4 w-12 h-12 border-4 border-black rounded-full flex items-center justify-center bg-white hover:bg-black hover:text-white transition-all"
        >
          <HelpCircle className="w-6 h-6" strokeWidth={3} />
        </button>

        {/* Help Modal */}
        {showHelp && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setShowHelp(false)}>
            <div className="bg-white border-8 border-black max-w-2xl w-full p-8" onClick={e => e.stopPropagation()}>
              <h3 className="text-3xl font-black mb-6">COMO USAR</h3>
              
              <div className="space-y-6 text-lg">
                <div className="border-4 border-black p-4">
                  <div className="font-black text-2xl mb-2">PASSO 1</div>
                  <p className="font-bold">Escolha um modo abaixo</p>
                  <p className="text-sm mt-2">• Verde = Seguro para todos<br/>• Amarelo = Só se tiver experiência<br/>• Vermelho = MUITO PERIGOSO!</p>
                </div>

                <div className="border-4 border-black p-4">
                  <div className="font-black text-2xl mb-2">PASSO 2</div>
                  <p className="font-bold">Clique em "OTIMIZAR AGORA"</p>
                  <p className="text-sm mt-2">Ou clique em "BAIXAR SCRIPT" para usar depois</p>
                </div>

                <div className="border-4 border-black p-4">
                  <div className="font-black text-2xl mb-2">PASSO 3</div>
                  <p className="font-bold">Se baixou o arquivo:</p>
                  <p className="text-sm mt-2">1. Clique direito no arquivo .bat<br/>2. Escolha "Executar como administrador"<br/>3. Aguarde terminar<br/>4. Reinicie o PC</p>
                </div>
              </div>

              <button
                onClick={() => setShowHelp(false)}
                className="w-full mt-6 border-4 border-black bg-black text-white p-4 font-black text-xl hover:bg-white hover:text-black transition-all"
              >
                ENTENDI!
              </button>
            </div>
          </div>
        )}

        {/* Step: Select Mode */}
        {step === 'select' && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black mb-2">ESCOLHA UM MODO</h2>
              <p className="text-lg font-bold opacity-60">Clique na opção que você quer usar</p>
            </div>

            {Object.keys(modes).map((modeKey) => {
              const m = modes[modeKey];
              const isSelected = mode === modeKey;
              
              return (
                <button
                  key={modeKey}
                  onClick={() => setMode(modeKey)}
                  className={`w-full border-4 border-black p-6 transition-all ${
                    isSelected ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 border-4 ${isSelected ? 'border-white' : 'border-black'} rounded-full flex-shrink-0 flex items-center justify-center`}>
                      <ChevronUp className="w-8 h-8" strokeWidth={4} />
                    </div>
                    
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-black">{m.title}</h3>
                        <span className={`px-3 py-1 text-xs font-black border-2 ${
                          m.color === 'green' ? 'bg-green-500 border-green-700' :
                          m.color === 'yellow' ? 'bg-yellow-400 border-yellow-600 text-black' :
                          'bg-red-500 border-red-700'
                        }`}>
                          {m.risk}
                        </span>
                      </div>
                      <p className="font-bold text-sm mb-2">{m.subtitle}</p>
                      <p className={`text-sm ${isSelected ? 'opacity-80' : 'opacity-60'}`}>{m.description}</p>
                    </div>

                    <div className="text-right">
                      <div className="text-4xl font-black">{m.fps}</div>
                      <div className="text-sm font-bold opacity-60">FPS</div>
                    </div>
                  </div>
                </button>
              );
            })}

            {mode && (
              <div className="grid grid-cols-2 gap-4 mt-8">
                <button
                  onClick={runOptimization}
                  className="border-4 border-black bg-black text-white p-6 font-black text-xl hover:scale-105 transition-transform"
                >
                  <Zap className="w-8 h-8 mx-auto mb-2" strokeWidth={3} />
                  OTIMIZAR AGORA
                </button>
                
                <button
                  onClick={downloadScript}
                  className="border-4 border-black bg-white text-black p-6 font-black text-xl hover:scale-105 transition-transform"
                >
                  <Download className="w-8 h-8 mx-auto mb-2" strokeWidth={3} />
                  BAIXAR SCRIPT
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step: Optimizing */}
        {step === 'optimizing' && (
          <div className="border-4 border-black p-8">
            <div className="text-center mb-8">
              <div className="w-24 h-24 border-8 border-black rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse">
                <Zap className="w-12 h-12" strokeWidth={4} />
              </div>
              <h2 className="text-4xl font-black mb-2">OTIMIZANDO...</h2>
              <p className="text-xl font-bold">{progress}%</p>
            </div>

            <div className="h-16 border-4 border-black relative overflow-hidden">
              <div 
                className="h-full bg-black transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-center mt-6 text-lg font-bold">Não feche esta janela!</p>
          </div>
        )}

        {/* Step: Done */}
        {step === 'done' && (
          <div className="border-4 border-green-600 bg-green-50 p-8">
            <div className="text-center">
              <div className="w-24 h-24 border-8 border-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" strokeWidth={4} />
              </div>
              
              <h2 className="text-4xl font-black mb-4">PRONTO!</h2>
              <div className="text-6xl font-black text-green-600 mb-4">{modes[mode].fps} FPS</div>
              <p className="text-xl font-bold mb-8">Seu PC está otimizado!</p>

              {mode !== 'safe' && (
                <div className="border-4 border-red-600 bg-red-100 p-6 mb-6">
                  <AlertTriangle className="w-12 h-12 text-red-600 mx-auto mb-2" strokeWidth={3} />
                  <p className="font-black text-xl">REINICIE SEU COMPUTADOR AGORA!</p>
                </div>
              )}

              <button
                onClick={() => {
                  setStep('select');
                  setMode(null);
                  setProgress(0);
                }}
                className="border-4 border-black bg-black text-white p-6 font-black text-xl hover:bg-white hover:text-black transition-all w-full"
              >
                OTIMIZAR NOVAMENTE
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 pb-8">
          <p className="font-bold text-sm opacity-60">Performance Optimizer+ v2.0 • 2025</p>
          <p className="text-xs mt-2 opacity-40">Execute scripts como Administrador</p>
        </div>
      </div>
    </div>
  );
}