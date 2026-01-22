import { motion, AnimatePresence } from 'framer-motion';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show label text */
  showLabel?: boolean;
  /** Additional CSS classes */
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export function ThemeToggle({ size = 'md', showLabel = false, className = '' }: ThemeToggleProps) {
  const { toggleTheme, isDark } = useTheme();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.button
        onClick={toggleTheme}
        className={`
          ${sizeClasses[size]}
          relative flex items-center justify-center
          rounded-full
          bg-base-200 hover:bg-base-300
          border border-base-300
          transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100
        `}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              <SunIcon className={`${iconSizes[size]} text-warning`} />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              <MoonIcon className={`${iconSizes[size]} text-primary`} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {showLabel && (
        <motion.span
          className="body-sm text-base-content"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? 'Dark' : 'Light'}
        </motion.span>
      )}
    </div>
  );
}

/**
 * Alternative toggle style - Switch/Toggle style
 */
export function ThemeSwitch({ className = '' }: { className?: string }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <label className={`flex items-center gap-3 cursor-pointer ${className}`}>
      <SunIcon className="w-5 h-5 text-warning" />
      <input
        type="checkbox"
        checked={isDark}
        onChange={toggleTheme}
        className="toggle toggle-primary"
        aria-label="Toggle dark mode"
      />
      <MoonIcon className="w-5 h-5 text-primary" />
    </label>
  );
}

/**
 * Dropdown style theme selector (for settings pages)
 */
export function ThemeSelector({ className = '' }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <select
      value={theme}
      onChange={(e) => setTheme(e.target.value as 'amicus-light' | 'amicus-dark')}
      className={`select select-bordered ${className}`}
      aria-label="Select theme"
    >
      <option value="amicus-light">Light Mode</option>
      <option value="amicus-dark">Dark Mode</option>
    </select>
  );
}

export default ThemeToggle;
