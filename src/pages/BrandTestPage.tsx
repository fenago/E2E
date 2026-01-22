import { useState } from 'react';
import {
  CheckCircleIcon,
  PlusIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserIcon,
  ChartBarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import { useTheme } from '../context/ThemeContext';
import {
  ThemeToggle,
  ThemeSwitch,
  ThemeSelector,
  Button,
  IconButton,
  ButtonGroup,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  CardFooter,
  StatCard,
  Input,
  Textarea,
  Checkbox,
  Toggle,
  RadioGroup,
  Select,
  Badge,
  StatusBadge,
  CountBadge,
  PillBadge,
  BadgeGroup,
} from '../components/ui';

export default function BrandTestPage() {
  const { theme, isDark } = useTheme();
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [radioValue, setRadioValue] = useState('option1');

  return (
    <div className="min-h-screen bg-base-100 text-base-content p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header with Theme Toggle */}
        <div className="flex justify-between items-center mb-12">
          <h1 className="heading-1">Amicus AI Brand Test</h1>
          <ThemeToggle size="lg" showLabel />
        </div>

        {/* Theme Toggle Variants Section */}
        <section className="mb-16 p-6 bg-base-200 rounded-lg">
          <h2 className="heading-2 mb-6">Theme Toggle Components</h2>
          <p className="body mb-4">Current theme: <strong>{theme}</strong> ({isDark ? 'Dark Mode' : 'Light Mode'})</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="heading-5">Icon Button (Default)</h4>
              <p className="body-sm text-base-content/70 mb-4">Animated icon toggle with Framer Motion</p>
              <div className="flex gap-4 items-center">
                <ThemeToggle size="sm" />
                <ThemeToggle size="md" />
                <ThemeToggle size="lg" />
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="heading-5">Switch Style</h4>
              <p className="body-sm text-base-content/70 mb-4">DaisyUI toggle switch with icons</p>
              <ThemeSwitch />
            </div>

            <div className="space-y-2">
              <h4 className="heading-5">Dropdown Selector</h4>
              <p className="body-sm text-base-content/70 mb-4">For settings pages</p>
              <ThemeSelector className="w-full max-w-xs" />
            </div>
          </div>
        </section>

        {/* Button Components Section */}
        <section className="mb-16">
          <h2 className="heading-2 mb-6">Button Components</h2>

          <h3 className="heading-4 mb-4">Variants</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="neutral">Neutral</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="outline">Outline</Button>
          </div>

          <h3 className="heading-4 mb-4">Brand Variants</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            <Button variant="brand">Brand</Button>
            <Button variant="outline-teal">Outline Teal</Button>
            <Button variant="ghost-teal">Ghost Teal</Button>
          </div>

          <h3 className="heading-4 mb-4">Semantic Variants</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            <Button variant="success">Success</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="error">Error</Button>
            <Button variant="info">Info</Button>
          </div>

          <h3 className="heading-4 mb-4">Sizes</h3>
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Button size="xs">Extra Small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>

          <h3 className="heading-4 mb-4">With Icons</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            <Button leftIcon={<PlusIcon className="w-5 h-5" />}>Add Item</Button>
            <Button rightIcon={<ArrowRightIcon className="w-5 h-5" />}>Continue</Button>
            <Button leftIcon={<PlusIcon className="w-5 h-5" />} rightIcon={<ArrowRightIcon className="w-5 h-5" />}>
              Both Icons
            </Button>
          </div>

          <h3 className="heading-4 mb-4">States</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button fullWidth variant="brand">Full Width</Button>
          </div>

          <h3 className="heading-4 mb-4">Icon Buttons</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            <IconButton icon={<PlusIcon className="w-5 h-5" />} aria-label="Add" size="sm" />
            <IconButton icon={<PlusIcon className="w-5 h-5" />} aria-label="Add" />
            <IconButton icon={<PlusIcon className="w-5 h-5" />} aria-label="Add" size="lg" />
            <IconButton icon={<MagnifyingGlassIcon className="w-5 h-5" />} aria-label="Search" variant="ghost" />
          </div>

          <h3 className="heading-4 mb-4">Button Group</h3>
          <ButtonGroup>
            <Button className="join-item">Left</Button>
            <Button className="join-item">Center</Button>
            <Button className="join-item">Right</Button>
          </ButtonGroup>
        </section>

        {/* Card Components Section */}
        <section className="mb-16">
          <h2 className="heading-2 mb-6">Card Components</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card variant="default" padding="md">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
              </CardHeader>
              <CardBody>
                <p className="body-sm">This is a default card with shadow styling.</p>
              </CardBody>
              <CardFooter>
                <Button size="sm">Action</Button>
              </CardFooter>
            </Card>

            <Card variant="bordered" padding="md">
              <CardHeader>
                <CardTitle>Bordered Card</CardTitle>
              </CardHeader>
              <CardBody>
                <p className="body-sm">This card has a subtle border.</p>
              </CardBody>
              <CardFooter>
                <Button size="sm" variant="outline">Action</Button>
              </CardFooter>
            </Card>

            <Card variant="elevated" padding="md">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
              </CardHeader>
              <CardBody>
                <p className="body-sm">This card has an elevated shadow.</p>
              </CardBody>
              <CardFooter>
                <Button size="sm" variant="brand">Action</Button>
              </CardFooter>
            </Card>
          </div>

          <h3 className="heading-4 mb-4">Gradient Border Card</h3>
          <Card variant="gradient-border" padding="lg" className="max-w-md">
            <CardHeader>
              <CardTitle>Special Feature</CardTitle>
              <Badge variant="accent">New</Badge>
            </CardHeader>
            <CardBody>
              <p className="body">This card features a gradient border that uses the brand colors.</p>
            </CardBody>
            <CardFooter>
              <Button variant="ghost">Learn More</Button>
              <Button variant="brand">Get Started</Button>
            </CardFooter>
          </Card>

          <h3 className="heading-4 mt-8 mb-4">Stat Cards</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              label="Calls Answered"
              value="1,234"
              change="+12% from last month"
              changeType="positive"
              icon={<PhoneIcon className="w-6 h-6" />}
            />
            <StatCard
              label="Hours Saved"
              value="48"
              change="This week"
              changeType="neutral"
              icon={<ClockIcon className="w-6 h-6" />}
            />
            <StatCard
              label="Client Satisfaction"
              value="98%"
              change="+3% improvement"
              changeType="positive"
              icon={<ChartBarIcon className="w-6 h-6" />}
            />
          </div>

          <h3 className="heading-4 mt-8 mb-4">Hoverable Card</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card variant="default" padding="md" hoverable clickable>
              <CardBody>
                <p className="heading-5 mb-2">Hover Me</p>
                <p className="body-sm text-base-content/70">This card lifts on hover and is clickable.</p>
              </CardBody>
            </Card>
          </div>
        </section>

        {/* Form Components Section */}
        <section className="mb-16">
          <h2 className="heading-2 mb-6">Form Components</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Input
                label="Name"
                placeholder="Enter your name"
                leftIcon={<UserIcon className="w-5 h-5" />}
              />

              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                leftIcon={<EnvelopeIcon className="w-5 h-5" />}
                helperText="We'll never share your email"
              />

              <Input
                label="Search"
                placeholder="Search..."
                leftIcon={<MagnifyingGlassIcon className="w-5 h-5" />}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />

              <Input
                label="Error State"
                placeholder="Invalid input"
                error="This field is required"
              />
            </div>

            <div className="space-y-6">
              <Select
                label="Country"
                placeholder="Select a country"
                options={[
                  { value: 'us', label: 'United States' },
                  { value: 'uk', label: 'United Kingdom' },
                  { value: 'ca', label: 'Canada' },
                ]}
                value={selectValue}
                onChange={(e) => setSelectValue(e.target.value)}
              />

              <Textarea
                label="Message"
                placeholder="Enter your message..."
                rows={4}
              />

              <div className="space-y-2">
                <Checkbox label="I agree to the terms and conditions" />
                <Checkbox label="Subscribe to newsletter" defaultChecked />
              </div>

              <Toggle label="Enable notifications" />
            </div>
          </div>

          <h3 className="heading-4 mt-8 mb-4">Radio Group</h3>
          <RadioGroup
            name="plan"
            label="Select a plan"
            options={[
              { value: 'option1', label: 'Solo Practitioner - $199/mo' },
              { value: 'option2', label: 'Small Firm - $349/mo' },
              { value: 'option3', label: 'Growth - $499/mo' },
            ]}
            value={radioValue}
            onChange={setRadioValue}
          />

          <h3 className="heading-4 mt-8 mb-4">Input Sizes</h3>
          <div className="flex flex-wrap items-end gap-4">
            <Input label="Extra Small" inputSize="xs" placeholder="xs" className="max-w-[150px]" />
            <Input label="Small" inputSize="sm" placeholder="sm" className="max-w-[150px]" />
            <Input label="Medium" inputSize="md" placeholder="md" className="max-w-[150px]" />
            <Input label="Large" inputSize="lg" placeholder="lg" className="max-w-[150px]" />
          </div>
        </section>

        {/* Badge Components Section */}
        <section className="mb-16">
          <h2 className="heading-2 mb-6">Badge Components</h2>

          <h3 className="heading-4 mb-4">Variants</h3>
          <BadgeGroup className="mb-8">
            <Badge>Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="ghost">Ghost</Badge>
            <Badge variant="outline">Outline</Badge>
          </BadgeGroup>

          <h3 className="heading-4 mb-4">Semantic Variants</h3>
          <BadgeGroup className="mb-8">
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="info">Info</Badge>
          </BadgeGroup>

          <h3 className="heading-4 mb-4">Sizes</h3>
          <BadgeGroup className="mb-8">
            <Badge size="xs">Extra Small</Badge>
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
            <Badge size="lg">Large</Badge>
          </BadgeGroup>

          <h3 className="heading-4 mb-4">Status Badges</h3>
          <BadgeGroup className="mb-8">
            <StatusBadge status="online" />
            <StatusBadge status="offline" />
            <StatusBadge status="busy" />
            <StatusBadge status="away" />
          </BadgeGroup>

          <h3 className="heading-4 mb-4">Count Badges</h3>
          <BadgeGroup className="mb-8">
            <CountBadge count={5} />
            <CountBadge count={42} variant="secondary" />
            <CountBadge count={150} max={99} variant="error" />
          </BadgeGroup>

          <h3 className="heading-4 mb-4">Pill Badges</h3>
          <BadgeGroup className="mb-8">
            <PillBadge>Tag</PillBadge>
            <PillBadge variant="secondary" removable onRemove={() => {}}>
              Removable
            </PillBadge>
            <PillBadge variant="accent" icon={<CheckCircleIcon className="w-4 h-4" />}>
              With Icon
            </PillBadge>
          </BadgeGroup>
        </section>

        {/* Color Palette Section */}
        <section className="mb-16">
          <h2 className="heading-2 mb-6">Color Palette</h2>

          <h3 className="heading-4 mb-4">Primary Colors (Brand Gradient)</h3>
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              { name: 'Deep Navy', hex: '#0a192f' },
              { name: 'Deep Pine', hex: '#053338' },
              { name: 'Dark Teal', hex: '#004d40' },
              { name: 'Teal', hex: '#00796b' },
              { name: 'Sea Green', hex: '#009384' },
              { name: 'Bright Teal', hex: '#00a99d' },
            ].map((color) => (
              <div key={color.hex} className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-lg" style={{ backgroundColor: color.hex }}></div>
                <span className="body-sm mt-2">{color.name}</span>
                <span className="caption">{color.hex}</span>
              </div>
            ))}
          </div>

          <h3 className="heading-4 mb-4">Brand Gradient</h3>
          <div className="h-16 rounded-lg bg-brand-gradient mb-8"></div>
        </section>

        {/* Typography Section */}
        <section className="mb-16">
          <h2 className="heading-2 mb-6">Typography</h2>

          <div className="space-y-4 mb-8">
            <div>
              <span className="caption">Display (64px - DM Serif Display)</span>
              <p className="text-display">The quick brown fox</p>
            </div>
            <div>
              <span className="caption">Heading 1 (48px)</span>
              <h1 className="heading-1">The quick brown fox jumps</h1>
            </div>
            <div>
              <span className="caption">Heading 2 (40px)</span>
              <h2 className="heading-2">The quick brown fox jumps over</h2>
            </div>
            <div>
              <span className="caption">Heading 3 (32px)</span>
              <h3 className="heading-3">The quick brown fox jumps over the lazy dog</h3>
            </div>
          </div>

          <div className="mt-8">
            <span className="caption block mb-2">Gradient Text Effect</span>
            <h2 className="text-brand-gradient heading-2">Amicus AI Brand Gradient Text</h2>
          </div>
        </section>

        {/* Hero Section Preview */}
        <section className="mb-16">
          <h2 className="heading-2 mb-6">Hero Section Preview</h2>

          <div className="bg-brand-gradient rounded-lg p-12 text-white">
            <Badge variant="accent" className="mb-4">The Most Reliable Member of Your Firm</Badge>
            <h1 className="heading-1 mb-4">Eliminate Distractions. Never Miss a Client Call Again.</h1>
            <p className="body-lg mb-8 max-w-2xl opacity-90">
              Amicus AI provides your small law firm with a professional, 24/7 voice agent to answer calls,
              book appointments, and onboard new clients—all for less than 10% the cost of a human receptionist.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-white text-primary-deep-navy hover:bg-gray-100" animated={false}>
                Schedule a Free Demo
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10" animated={false}>
                Watch Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Validation Checklist */}
        <section className="mb-16 p-6 bg-base-200 rounded-lg">
          <h2 className="heading-2 mb-6">Phase 3 Validation Checklist</h2>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Button component with all variants and sizes</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Button loading and disabled states</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>IconButton and ButtonGroup components</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Card component with variants (default, bordered, elevated, gradient-border)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Card sub-components (Header, Title, Body, Footer)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>StatCard component for metrics</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Input component with label, error, helper text, icons</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Textarea, Checkbox, Radio, Toggle components</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Select component with options</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>Badge variants (Status, Count, Pill)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-success" />
              <span>All components work in both light and dark modes</span>
            </li>
          </ul>
        </section>

      </div>
    </div>
  );
}
