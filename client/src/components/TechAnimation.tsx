import React, { useState, useEffect } from 'react';
import { Server, Cloud, Cpu, Terminal, Shield, CheckCircle2, Activity, Wifi } from 'lucide-react';

export const TechAnimation: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
      {/* Outer ambient glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl blur-xl opacity-30 animate-pulse"></div>

      {/* Main glass frame */}
      <div className="relative rounded-2xl bg-slate-900/90 border border-slate-700/60 p-5 md:p-6 shadow-2xl backdrop-blur-xl overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
            <span className="text-xs font-mono text-slate-400 ml-2">kinetix-infra-core.sh</span>
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>SYSTEM HEALTHY</span>
          </div>
        </div>

        {/* Dynamic Topology Grid */}
        <div className="py-5 space-y-4">
          {/* Cloud & Edge Network Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className={`p-3 rounded-xl border transition-all duration-300 ${
              activeStep === 0 
                ? 'bg-blue-950/40 border-blue-500/50 shadow-lg shadow-blue-500/10' 
                : 'bg-slate-950/40 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <Cloud className="w-5 h-5 text-blue-400" />
                <Wifi className="w-3.5 h-3.5 text-blue-400/80" />
              </div>
              <div className="text-xs font-medium text-slate-200">Cloud Layer</div>
              <div className="text-[11px] text-slate-400 font-mono">Edge CDN & DNS</div>
            </div>

            <div className={`p-3 rounded-xl border transition-all duration-300 ${
              activeStep === 1 
                ? 'bg-indigo-950/40 border-indigo-500/50 shadow-lg shadow-indigo-500/10' 
                : 'bg-slate-950/40 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <Server className="w-5 h-5 text-indigo-400" />
                <Activity className="w-3.5 h-3.5 text-indigo-400/80" />
              </div>
              <div className="text-xs font-medium text-slate-200">VPS & Compute</div>
              <div className="text-[11px] text-slate-400 font-mono">Nginx Cluster</div>
            </div>

            <div className={`p-3 rounded-xl border transition-all duration-300 ${
              activeStep === 2 
                ? 'bg-purple-950/40 border-purple-500/50 shadow-lg shadow-purple-500/10' 
                : 'bg-slate-950/40 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <Cpu className="w-5 h-5 text-purple-400" />
                <Shield className="w-3.5 h-3.5 text-purple-400/80" />
              </div>
              <div className="text-xs font-medium text-slate-200">Database & API</div>
              <div className="text-[11px] text-slate-400 font-mono">Postgres / Node</div>
            </div>
          </div>

          {/* Connected Network Pipeline Bar */}
          <div className="relative py-2 px-3 rounded-lg bg-slate-950/70 border border-slate-800 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center space-x-1.5">
                <Terminal className="w-3.5 h-3.5 text-slate-400" />
                <span>$ git push origin production</span>
              </span>
              <span className="text-emerald-400 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>CI/CD Deployed</span>
              </span>
            </div>
            
            {/* Animated progress bar */}
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-700 ease-out"
                style={{ width: `${((activeStep + 1) / 4) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Interactive Server Rack Visualizer */}
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Cluster Telemetry</span>
              <span className="text-sky-400">SSL 256-Bit • TLS 1.3</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Response Latency</span>
                <span className="text-emerald-400 font-semibold">18ms</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-slate-400">Uptime Guarantee</span>
                <span className="text-sky-400 font-semibold">99.9% Target</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Sub-badges */}
        <div className="pt-3 border-t border-slate-800/70 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
            <span>Web Applications</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
            <span>Cloud Hosting</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            <span>DevOps Pipelines</span>
          </span>
        </div>
      </div>
    </div>
  );
};
