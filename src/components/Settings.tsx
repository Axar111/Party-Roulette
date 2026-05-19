import { Moon, Sun, Volume2, VolumeX, Smartphone, Globe, Info, ShieldCheck } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { motion } from 'motion/react';

export function Settings() {
  const { settings, updateSettings } = useTheme();

  const sections = [
    {
      title: 'Preferences',
      items: [
        {
          id: 'darkMode',
          label: 'Dark Mode',
          icon: settings.darkMode ? <Moon size={20} /> : <Sun size={20} />,
          value: settings.darkMode,
          action: () => updateSettings({ darkMode: !settings.darkMode })
        },
        {
          id: 'sound',
          label: 'Sound Effects',
          icon: settings.soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />,
          value: settings.soundEnabled,
          action: () => updateSettings({ soundEnabled: !settings.soundEnabled })
        },
        {
          id: 'haptic',
          label: 'Haptic Feedback',
          icon: <Smartphone size={20} />,
          value: settings.hapticEnabled,
          action: () => updateSettings({ hapticEnabled: !settings.hapticEnabled })
        }
      ]
    },
    {
      title: 'Language',
      items: [
        {
          id: 'lang',
          label: 'Game Language',
          icon: <Globe size={20} />,
          value: settings.language.toUpperCase(),
          action: () => {
            const next = settings.language === 'en' ? 'es' : settings.language === 'es' ? 'fr' : 'en';
            updateSettings({ language: next });
          }
        }
      ]
    },
    {
      title: 'App Info',
      items: [
        { id: 'privacy', label: 'Privacy Policy', icon: <ShieldCheck size={20} />, isLink: true },
        { id: 'about', label: 'About App', icon: <Info size={20} />, isLink: true }
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="pt-4">
        <h1 className="text-3xl font-black italic tracking-tighter uppercase leading-none text-zinc-900 dark:text-zinc-100">
          <span className="text-gradient-cyan">App</span><br/>Settings
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-[10px] font-black tracking-[0.3em] uppercase mt-2">Configure your game</p>
      </div>

      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.title} className="space-y-3">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 ml-4">
              {section.title}
            </h3>
            <div className="bg-black/5 dark:bg-white/5 rounded-[32px] overflow-hidden border border-black/5 dark:border-white/10 backdrop-blur-md">
              {section.items.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`w-full flex items-center justify-between p-5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-zinc-900 dark:text-zinc-100 ${
                    idx !== section.items.length - 1 ? 'border-b border-black/5 dark:border-white/5' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-black/5 dark:bg-white/5 rounded-xl text-cyan-600 dark:text-cyan-400 border border-black/5 dark:border-white/5">
                      {item.icon}
                    </div>
                    <span className="font-bold">{item.label}</span>
                  </div>
                  
                  {typeof item.value === 'boolean' ? (
                    <div className={`w-12 h-6 rounded-full p-1 transition-colors ${item.value ? 'bg-cyan-500' : 'bg-black/20 dark:bg-white/10'}`}>
                      <motion.div
                        animate={{ x: item.value ? 24 : 0 }}
                        className="w-4 h-4 bg-zinc-50 dark:bg-white rounded-full shadow-sm"
                      />
                    </div>
                  ) : (
                    <span className="text-xs font-black text-cyan-600 dark:text-cyan-400 tracking-widest">{item.value}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 text-center">
        <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium italic">Version 1.0.0 (Production Build)</p>
      </div>
    </div>
  );
}
