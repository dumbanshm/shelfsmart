
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  BarChart3, 
  AlertTriangle, 
  TrendingUp, 
  Package, 
  Shield, 
  Zap,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: AlertTriangle,
      title: 'Dead Stock Risk Analysis',
      description: 'Identify items at risk of becoming dead stock before it\'s too late',
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-50 dark:bg-red-950/20',
      iconColor: 'text-red-600 dark:text-red-400'
    },
    {
      icon: TrendingUp,
      title: 'Financial Insights',
      description: 'Track amounts wasted, saved, and optimize your inventory investment',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-950/20',
      iconColor: 'text-green-600 dark:text-green-400'
    },
    {
      icon: Package,
      title: 'Current Inventory',
      description: 'Real-time visibility into your complete inventory status',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20',
      iconColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Interactive charts and graphs with fluid animations',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20',
      iconColor: 'text-purple-600 dark:text-purple-400'
    },
    {
      icon: Shield,
      title: 'Smart Monitoring',
      description: 'Automated alerts and intelligent recommendations',
      color: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/20',
      iconColor: 'text-indigo-600 dark:text-indigo-400'
    },
    {
      icon: Zap,
      title: 'Model Recalibration',
      description: 'Keep your predictions accurate with one-click model updates',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950/20',
      iconColor: 'text-yellow-600 dark:text-yellow-400'
    }
  ];

  const benefits = [
    'Reduce inventory waste by up to 40%',
    'Optimize stock levels automatically',
    'Real-time insights and alerts',
    'Fluid animations and dark mode support'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm bg-white/80 dark:bg-slate-900/80">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent leading-normal">ShelfSmart</h1>
          </div>
          <Link href="/app">
            <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-950/20">
              Go to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-400 dark:via-purple-400 dark:to-indigo-400 bg-clip-text text-transparent leading-tight">
            Intelligent Inventory Management
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
            Transform your inventory management with AI-powered insights, dead stock analysis, 
            and real-time financial tracking. Make smarter decisions and reduce waste.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/app">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl animate-scale-in">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/app/dead-stock">
              <Button variant="outline" size="lg" className="border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800 animate-scale-in shadow-md">
                View Dead Stock Analysis
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold mb-4 text-slate-800 dark:text-slate-200 leading-normal">Powerful Features</h3>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Everything you need to optimize your inventory and reduce waste
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className={`group p-6 rounded-xl border border-border ${feature.bgColor} hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in backdrop-blur-sm`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200 leading-normal">{feature.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-r from-slate-100/50 to-blue-100/50 dark:from-slate-800/50 dark:to-blue-900/50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4 text-slate-800 dark:text-slate-200 leading-normal">Why Choose ShelfSmart?</h3>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                Join hundreds of businesses optimizing their inventory management
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div 
                    key={benefit}
                    className="flex items-center space-x-3 animate-slide-in-left"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <span className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="relative animate-slide-in-right">
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-border rounded-xl p-8 shadow-xl">
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
                      <div className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 dark:from-red-400 dark:to-orange-400 bg-clip-text text-transparent mb-2 leading-normal">40%</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Waste Reduction</div>
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2 leading-normal">24/7</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Monitoring</div>
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
                      <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent mb-2 leading-normal">Real-time</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Insights</div>
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
                      <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-2 leading-normal">AI-Powered</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Predictions</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto animate-fade-in bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-2xl p-12 border border-blue-200/50 dark:border-blue-800/50">
          <h3 className="text-3xl font-bold mb-4 text-slate-800 dark:text-slate-200 leading-normal">Ready to Optimize Your Inventory?</h3>
          <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
            Start reducing waste and maximizing profits with intelligent inventory management
          </p>
          <Link href="/app">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl animate-scale-in">
              Access Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center text-slate-600 dark:text-slate-400">
          <p className="leading-relaxed">&copy; 2024 ShelfSmart. Intelligent inventory management for modern businesses.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
