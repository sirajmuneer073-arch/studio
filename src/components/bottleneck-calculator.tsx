"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Cpu, 
  Monitor, 
  Search, 
  ChevronDown, 
  Info, 
  Activity, 
  Zap, 
  Computer, 
  ArrowRight,
  Loader2,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { CPUS, GPUS, RESOLUTIONS, RAM_OPTIONS, HardwareItem } from '@/lib/hardware-data';
import { aiBottleneckExplanation, AiBottleneckExplanationOutput } from '@/ai/flows/ai-bottleneck-explanation-flow';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function BottleneckCalculator() {
  const [selectedCpu, setSelectedCpu] = useState<string>('');
  const [selectedGpu, setSelectedGpu] = useState<string>('');
  const [resolution, setResolution] = useState<string>(RESOLUTIONS[0].name);
  const [ram, setRam] = useState<string>('16');
  const [scenario, setScenario] = useState<string>('gaming');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState<{
    percentage: number;
    component: 'CPU' | 'GPU';
    aiInsight?: AiBottleneckExplanationOutput;
  } | null>(null);

  const cpuSearch = useMemo(() => CPUS.find(c => c.id === selectedCpu), [selectedCpu]);
  const gpuSearch = useMemo(() => GPUS.find(g => g.id === selectedGpu), [selectedGpu]);

  const handleCalculate = async () => {
    if (!selectedCpu || !selectedGpu) return;

    setCalculating(true);
    setResult(null);

    // Mock Calculation Logic
    // In a real app, this would be more complex and depend on resolution weights
    const cpu = CPUS.find(c => c.id === selectedCpu)!;
    const gpu = GPUS.find(g => g.id === selectedGpu)!;
    const resObj = RESOLUTIONS.find(r => r.name === resolution)!;
    
    // Resolution changes impact: 4K is GPU heavy (makes CPU less likely to bottleneck)
    // 1080p is CPU heavy (makes CPU more likely to bottleneck)
    const normalizedCpuScore = cpu.score;
    const normalizedGpuScore = gpu.score * resObj.weight;

    let bottleneckPercentage = 0;
    let component: 'CPU' | 'GPU' = 'CPU';

    if (normalizedCpuScore < normalizedGpuScore) {
      bottleneckPercentage = Math.min(((normalizedGpuScore - normalizedCpuScore) / normalizedGpuScore) * 100, 100);
      component = 'CPU';
    } else {
      bottleneckPercentage = Math.min(((normalizedCpuScore - normalizedGpuScore) / normalizedCpuScore) * 100, 100);
      component = 'GPU';
    }

    // Safety rounding
    bottleneckPercentage = parseFloat(bottleneckPercentage.toFixed(1));

    try {
      const insight = await aiBottleneckExplanation({
        cpuName: cpu.name,
        gpuName: gpu.name,
        resolution,
        ramGb: parseInt(ram),
        bottleneckPercentage,
        bottleneckComponent: component,
        usageScenario: scenario
      });

      setResult({
        percentage: bottleneckPercentage,
        component,
        aiInsight: insight
      });
    } catch (error) {
      console.error("AI Insight failed", error);
      setResult({
        percentage: bottleneckPercentage,
        component
      });
    } finally {
      setCalculating(false);
    }
  };

  const getBottleneckColor = (percent: number) => {
    if (percent <= 10) return "text-emerald-500";
    if (percent <= 20) return "text-amber-500";
    return "text-rose-500";
  };

  const getProgressColor = (percent: number) => {
    if (percent <= 10) return "bg-emerald-500";
    if (percent <= 20) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Input Section - Left */}
      <div className="lg:col-span-5 space-y-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#3388FF]" />
              System Components
            </CardTitle>
            <CardDescription>Select your hardware for analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cpu">Select CPU</Label>
                <Select value={selectedCpu} onValueChange={setSelectedCpu}>
                  <SelectTrigger id="cpu" className="bg-slate-950 border-slate-800">
                    <SelectValue placeholder="Search CPU..." />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800">
                    {CPUS.map(cpu => (
                      <SelectItem key={cpu.id} value={cpu.id}>{cpu.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="gpu">Select GPU</Label>
                <Select value={selectedGpu} onValueChange={setSelectedGpu}>
                  <SelectTrigger id="gpu" className="bg-slate-950 border-slate-800">
                    <SelectValue placeholder="Search GPU..." />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800">
                    {GPUS.map(gpu => (
                      <SelectItem key={gpu.id} value={gpu.id}>{gpu.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="resolution">Resolution</Label>
                  <Select value={resolution} onValueChange={setResolution}>
                    <SelectTrigger id="resolution" className="bg-slate-950 border-slate-800">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800">
                      {RESOLUTIONS.map(res => (
                        <SelectItem key={res.id} value={res.name}>{res.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ram">RAM (GB)</Label>
                  <Select value={ram} onValueChange={setRam}>
                    <SelectTrigger id="ram" className="bg-slate-950 border-slate-800">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800">
                      {RAM_OPTIONS.map(opt => (
                        <SelectItem key={opt} value={opt.toString()}>{opt}GB</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button 
                variant="ghost" 
                className="text-[#33B3CC] hover:text-[#3388FF] p-0 h-auto font-medium"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                {showAdvanced ? 'Hide' : 'Show'} Advanced Options
              </Button>
              
              {showAdvanced && (
                <div className="mt-4 space-y-4 p-4 rounded-lg bg-slate-950/50 border border-slate-800/50 animate-in slide-in-from-top-2">
                  <div className="space-y-2">
                    <Label htmlFor="scenario">Primary Usage Scenario</Label>
                    <Select value={scenario} onValueChange={setScenario}>
                      <SelectTrigger id="scenario" className="bg-slate-950 border-slate-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="gaming">Ultra Gaming (4K/144Hz)</SelectItem>
                        <SelectItem value="streaming">Streaming & Content Creation</SelectItem>
                        <SelectItem value="productivity">General Productivity</SelectItem>
                        <SelectItem value="workstation">Heavy Rendering / AI Workstation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>

            <Button 
              className="w-full bg-[#3388FF] hover:bg-[#2277EE] text-white font-bold py-6 transition-all shadow-[0_0_20px_rgba(51,136,255,0.3)]"
              onClick={handleCalculate}
              disabled={calculating || !selectedCpu || !selectedGpu}
            >
              {calculating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing System...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-5 w-5 fill-white" />
                  Calculate Bottleneck
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Specs Lookup Footer Card */}
        <Card className="glass-card border-dashed border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Computer className="w-4 h-4 text-[#33B3CC]" />
              Check Your Laptop Specs
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-3">
            <div className="flex gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-xs shrink-0">1</span>
              <p>Right-click the <b>Start button</b> and select <b>Task Manager</b>.</p>
            </div>
            <div className="flex gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-xs shrink-0">2</span>
              <p>Navigate to the <b>Performance</b> tab to view your CPU and GPU models.</p>
            </div>
            <div className="flex gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-xs shrink-0">3</span>
              <p>Note down the exact model names to input them above.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Information Section - Right */}
      <div className="lg:col-span-7 space-y-8">
        {!result && !calculating ? (
          <Card className="glass-card h-[400px] flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
              <Monitor className="w-10 h-10 text-slate-600" />
            </div>
            <CardTitle className="text-2xl mb-2">Ready to Analyze</CardTitle>
            <CardDescription className="max-w-xs">
              Fill in your system specifications on the left to see your potential performance bottlenecks and AI recommendations.
            </CardDescription>
          </Card>
        ) : calculating ? (
          <Card className="glass-card h-[400px] flex flex-col items-center justify-center text-center p-8">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-4 border-slate-800 rounded-full"></div>
              <div className="absolute top-0 w-24 h-24 border-4 border-[#3388FF] border-t-transparent rounded-full animate-spin"></div>
            </div>
            <CardTitle className="text-2xl mb-2">Simulating Workload...</CardTitle>
            <CardDescription>
              Our engine is comparing hardware architectures and generating AI performance insights.
            </CardDescription>
          </Card>
        ) : result && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Primary Result Card */}
            <Card className="glass-card overflow-hidden">
              <div className={cn("h-1.5 w-full", getProgressColor(result.percentage))} />
              <CardContent className="pt-8 space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <Badge variant="outline" className="mb-2 text-[#33B3CC] border-[#33B3CC]/30 bg-[#33B3CC]/5 uppercase tracking-wider">Analysis Complete</Badge>
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                      Your {result.component} Bottleneck
                      <span className={cn("text-5xl font-black", getBottleneckColor(result.percentage))}>
                        {result.percentage}%
                      </span>
                    </h2>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-center min-w-[160px]">
                    <p className="text-xs text-muted-foreground uppercase mb-1">Status</p>
                    <p className={cn("text-xl font-bold uppercase", getBottleneckColor(result.percentage))}>
                      {result.percentage <= 10 ? 'Optimal' : result.percentage <= 20 ? 'Sub-Optimal' : 'Bottlenecked'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Performance Balance</span>
                    <span>{result.percentage}% Utilization Gap</span>
                  </div>
                  <Progress 
                    value={result.percentage} 
                    className="h-3 bg-slate-800"
                    style={{ '--progress-background': result.percentage <= 10 ? '#10b981' : result.percentage <= 20 ? '#f59e0b' : '#f43f5e' } as any}
                  />
                  <p className="text-sm text-muted-foreground italic">
                    *A lower percentage indicates a more balanced system. Results under 10% are considered excellent.
                  </p>
                </div>

                {result.aiInsight && (
                  <div className="space-y-6 pt-4 border-t border-slate-800">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[#3388FF]">
                        <Lightbulb className="w-5 h-5" />
                        <h3 className="text-lg font-bold">Expert Explanation</h3>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        {result.aiInsight.explanation}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[#33B3CC]">
                        <CheckCircle2 className="w-5 h-5" />
                        <h3 className="text-lg font-bold">Actionable Recommendations</h3>
                      </div>
                      <div className="grid gap-3">
                        {result.aiInsight.recommendations.map((rec, i) => (
                          <div key={i} className="flex gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-800 text-sm text-slate-300">
                            <ArrowRight className="w-4 h-4 shrink-0 mt-0.5 text-[#3388FF]" />
                            {rec}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Legend Card */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Info className="w-5 h-5 text-[#3388FF]" />
              Understanding Your Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-emerald-500 font-bold mb-1">0% - 10%</p>
                <p className="text-xs text-muted-foreground">Optimal balance. Your components are well-matched for this workload.</p>
              </div>
              <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <p className="text-amber-500 font-bold mb-1">10% - 20%</p>
                <p className="text-xs text-muted-foreground">Minor bottleneck. You might experience slight performance dips in heavy tasks.</p>
              </div>
              <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
                <p className="text-rose-500 font-bold mb-1">20% - 100%</p>
                <p className="text-xs text-muted-foreground">Significant bottleneck. One component is severely limiting the other's potential.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
