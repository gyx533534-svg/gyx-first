'use client';

import { useState } from 'react';

export default function Home() {
  const [count, setCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleIncrement = () => {
    setIsAnimating(true);
    setCount(count + 1);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleDecrement = () => {
    setIsAnimating(true);
    setCount(count - 1);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleReset = () => {
    setIsAnimating(true);
    setCount(0);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <main 
      className="min-h-screen relative overflow-hidden font-[family-name:var(--font-orbitron)]"
      style={{
        background: 'linear-gradient(135deg, #0a0e27 0%, #050814 50%, #1a1047 100%)',
      }}
    >
      {/* 赛博网格背景 */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(var(--grid-color) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite',
        }}
      />

      {/* 扫描线效果 */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(transparent 50%, rgba(0, 245, 255, 0.03) 50%)',
          backgroundSize: '100% 4px',
          animation: 'scan-line 8s linear infinite',
        }}
      />

      {/* 霓虹光晕装饰 */}
      <div className="absolute top-20 left-20 w-96 h-96 rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--neon-pink) 0%, transparent 70%)' }} />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--neon-cyan) 0%, transparent 70%)' }} />

      {/* 主容器 */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          
          {/* 标题区域 */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-block">
              <h1 
                className="text-6xl font-black tracking-wider mb-2"
                style={{
                  color: 'var(--neon-cyan)',
                  textShadow: `
                    0 0 10px var(--neon-cyan),
                    0 0 20px var(--neon-cyan),
                    0 0 40px var(--neon-cyan),
                    0 0 80px var(--neon-cyan)
                  `,
                  animation: 'neon-glow 2s ease-in-out infinite',
                }}
              >
                NEON COUNTER
              </h1>
              <div 
                className="h-1 w-full"
                style={{
                  background: 'linear-gradient(90deg, transparent, var(--neon-cyan), transparent)',
                  boxShadow: '0 0 10px var(--neon-cyan)',
                }}
              />
            </div>
            <p 
              className="text-sm tracking-[0.3em] font-[family-name:var(--font-space-mono)]"
              style={{ color: 'var(--neon-yellow)' }}
            >
              [ 赛博朋克计数器 ]
            </p>
          </div>

          {/* 计数器显示区 */}
          <div 
            className="relative mb-12 p-12 rounded-2xl border-2"
            style={{
              background: 'rgba(10, 14, 39, 0.6)',
              borderColor: count < 0 ? 'var(--neon-pink)' : 'var(--neon-cyan)',
              boxShadow: count < 0 
                ? '0 0 30px var(--neon-pink), inset 0 0 30px rgba(255, 0, 110, 0.1)'
                : '0 0 30px var(--neon-cyan), inset 0 0 30px rgba(0, 245, 255, 0.1)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* 终端风格标题栏 */}
            <div className="absolute top-4 left-4 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" style={{ boxShadow: '0 0 5px #ef4444' }} />
              <div className="w-3 h-3 rounded-full bg-yellow-500" style={{ boxShadow: '0 0 5px #eab308' }} />
              <div className="w-3 h-3 rounded-full bg-green-500" style={{ boxShadow: '0 0 5px #22c55e' }} />
            </div>

            {/* 数字显示 */}
            <div className="text-center">
              <div 
                className={`text-[140px] font-black leading-none transition-all duration-300 ${isAnimating ? 'scale-110' : 'scale-100'}`}
                style={{
                  color: count < 0 ? 'var(--neon-pink)' : 'var(--neon-cyan)',
                  textShadow: count < 0
                    ? '0 0 20px var(--neon-pink), 0 0 40px var(--neon-pink), 0 0 80px var(--neon-pink)'
                    : '0 0 20px var(--neon-cyan), 0 0 40px var(--neon-cyan), 0 0 80px var(--neon-cyan)',
                  fontFamily: 'var(--font-orbitron)',
                  animation: isAnimating ? 'flip-in 0.3s ease-out' : 'none',
                }}
              >
                {count}
              </div>

              {/* 状态指示器 */}
              <div className="mt-6 font-[family-name:var(--font-space-mono)] text-sm tracking-widest">
                {count < 0 && (
                  <span 
                    className="inline-block px-4 py-2 border"
                    style={{
                      color: 'var(--neon-pink)',
                      borderColor: 'var(--neon-pink)',
                      boxShadow: '0 0 10px var(--neon-pink)',
                      animation: 'flicker 1s ease-in-out infinite',
                    }}
                  >
                    ⚠ NEGATIVE VALUE
                  </span>
                )}
                {count > 0 && (
                  <span 
                    className="inline-block px-4 py-2 border"
                    style={{
                      color: 'var(--neon-yellow)',
                      borderColor: 'var(--neon-yellow)',
                      boxShadow: '0 0 10px var(--neon-yellow)',
                    }}
                  >
                    ↑ INCREMENTING
                  </span>
                )}
                {count === 0 && (
                  <span 
                    className="inline-block px-4 py-2 border"
                    style={{
                      color: 'var(--neon-purple)',
                      borderColor: 'var(--neon-purple)',
                      boxShadow: '0 0 10px var(--neon-purple)',
                    }}
                  >
                    ◎ INITIALIZED
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 控制按钮组 */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* 增加按钮 */}
            <button
              onClick={handleIncrement}
              className="group relative py-6 px-6 font-bold text-lg tracking-wider transition-all duration-200 active:scale-95 border-2 rounded-lg overflow-hidden"
              style={{
                color: 'var(--neon-cyan)',
                borderColor: 'var(--neon-cyan)',
                background: 'rgba(0, 245, 255, 0.05)',
                boxShadow: '0 0 20px rgba(0, 245, 255, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 245, 255, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 30px var(--neon-cyan)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 245, 255, 0.05)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.3)';
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span className="text-2xl">▲</span>
                <span>增加</span>
              </span>
            </button>

            {/* 重置按钮 */}
            <button
              onClick={handleReset}
              className="group relative py-6 px-6 font-bold text-lg tracking-wider transition-all duration-200 active:scale-95 border-2 rounded-lg overflow-hidden"
              style={{
                color: 'var(--neon-purple)',
                borderColor: 'var(--neon-purple)',
                background: 'rgba(131, 56, 236, 0.05)',
                boxShadow: '0 0 20px rgba(131, 56, 236, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(131, 56, 236, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 30px var(--neon-purple)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(131, 56, 236, 0.05)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(131, 56, 236, 0.3)';
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span className="text-2xl">◎</span>
                <span>重置</span>
              </span>
            </button>

            {/* 减少按钮 */}
            <button
              onClick={handleDecrement}
              className="group relative py-6 px-6 font-bold text-lg tracking-wider transition-all duration-200 active:scale-95 border-2 rounded-lg overflow-hidden"
              style={{
                color: 'var(--neon-pink)',
                borderColor: 'var(--neon-pink)',
                background: 'rgba(255, 0, 110, 0.05)',
                boxShadow: '0 0 20px rgba(255, 0, 110, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 0, 110, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 30px var(--neon-pink)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 0, 110, 0.05)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 0, 110, 0.3)';
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span className="text-2xl">▼</span>
                <span>减少</span>
              </span>
            </button>
          </div>

          {/* 底部信息栏 */}
          <div 
            className="text-center py-4 px-6 border rounded-lg font-[family-name:var(--font-space-mono)] text-xs tracking-[0.2em]"
            style={{
              color: 'var(--neon-yellow)',
              borderColor: 'rgba(255, 190, 11, 0.3)',
              background: 'rgba(255, 190, 11, 0.05)',
            }}
          >
            <div className="flex justify-center items-center gap-8">
              <span>STATUS: ONLINE</span>
              <span>•</span>
              <span>VALUE: {count}</span>
              <span>•</span>
              <span>MODE: {count < 0 ? 'ALERT' : 'NORMAL'}</span>
            </div>
          </div>

        </div>
      </div>

      {/* 版权信息 */}
      <div 
        className="absolute bottom-6 right-6 text-xs opacity-50 font-[family-name:var(--font-space-mono)] tracking-wider"
        style={{ color: 'var(--neon-cyan)' }}
      >
        REACT × NEXT.JS × 2026
      </div>
    </main>
  );
}
