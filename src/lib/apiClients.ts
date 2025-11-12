export const latencyClient = {
  async measureLatency(targetUrl: string): Promise<number> {
    const startTime = performance.now();
    
    try {
      await fetch(targetUrl, {
        method: 'HEAD',
        mode: 'no-cors',
        cache: 'no-store',
      });
      
      const endTime = performance.now();
      return Math.round(endTime - startTime);
    } catch (error) {
      console.error('Latency measurement error:', error);
      return -1;
    }
  },

  async measureAverageLatency(targetUrl: string, samples = 3): Promise<number> {
    const measurements: number[] = [];
    
    for (let i = 0; i < samples; i++) {
      const latency = await this.measureLatency(targetUrl);
      if (latency > 0) measurements.push(latency);
      
      if (i < samples - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
    
    if (measurements.length === 0) return -1;
    
    const average = measurements.reduce((a, b) => a + b, 0) / measurements.length;
    return Math.round(average);
  }
};
