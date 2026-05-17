import { useState, useEffect, useRef } from 'react';

export default function StatsCounter({ stats }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {stats.map((stat, index) => (
        <AnimatedStat key={index} stat={stat} isVisible={isVisible} delay={index * 150} />
      ))}
    </div>
  );
}

function AnimatedStat({ stat, isVisible, delay }) {
  const [count, setCount] = useState(0);
  const targetValue = stat.value;

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = targetValue / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
          setCount(targetValue);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [isVisible, targetValue, delay]);

  const formatValue = () => {
    if (stat.prefix === '$') {
      if (count >= 1000000) return `$${(count / 1000000).toFixed(1)}M`;
      if (count >= 1000) return `$${(count / 1000).toFixed(0)}K`;
      return `$${count}`;
    }
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toLocaleString();
  };

  return (
    <div className={`text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
         style={{ transitionDelay: `${delay}ms` }}>
      {stat.icon && <div className="text-primary mb-2 flex justify-center">{stat.icon}</div>}
      <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">
        {stat.prefix && stat.prefix !== '$' && stat.prefix}{formatValue()}{stat.suffix || ''}
      </div>
      <div className="text-sm text-neutral-500 font-medium">{stat.label}</div>
    </div>
  );
}
