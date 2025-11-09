'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Bot, Rocket, Building2, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  badge: 'Pricing Plans',
  mainTitle: 'Simple, Transparent',
  mainTitleHighlight: 'AI Pricing',
  mainDescription:
    'Choose the perfect AI automation plan for your business. Scale your operations with intelligent workflows and save time on repetitive tasks.',
  billingMonthly: 'Monthly',
  billingAnnual: 'Annual',
  billingAnnualBadge: 'Save 40%',

  plans: [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started with AI',
      price: '$29',
      annualPrice: '$17',
      period: '/month',
      badge: null,
      cta: 'Start Free Trial',
      ctaHref: '/signup',
      trial: '14-day free trial',
      popular: false,
      icon: Bot,
      features: [
        'Up to 100 AI automations/month',
        'Basic workflow templates',
        'Email & chat support',
        '5 team members',
        'Standard integrations',
        'Basic analytics dashboard',
      ],
    },
    {
      name: 'Expert',
      description: 'Advanced AI tools for growing businesses',
      price: '$49',
      annualPrice: '$29',
      period: '/month',
      badge: 'Most Popular',
      cta: 'Start Free Trial',
      ctaHref: '/signup',
      trial: '14-day free trial • No credit card required',
      popular: true,
      icon: Rocket,
      features: [
        'Up to 500 AI automations/month',
        'Advanced workflow builder',
        'Priority support',
        '15 team members',
        'Premium integrations',
        'Advanced analytics & reporting',
        'Custom AI model training',
        'API access',
      ],
    },
    {
      name: 'Professional',
      description: 'Comprehensive AI automation for established businesses',
      price: '$99',
      annualPrice: '$59',
      period: '/month',
      badge: 'Best Value',
      cta: 'Start Free Trial',
      ctaHref: '/signup',
      trial: '14-day free trial',
      popular: false,
      icon: Building2,
      features: [
        'Up to 2,000 AI automations/month',
        'Enterprise workflow templates',
        '24/7 priority support',
        '50 team members',
        'All integrations included',
        'Real-time analytics & insights',
        'Custom AI model development',
        'White-label solutions',
        'Advanced security features',
      ],
    },
    {
      name: 'Enterprise',
      description: 'Custom AI solutions for large organizations',
      price: 'Custom',
      annualPrice: 'Custom',
      period: '',
      badge: 'Contact Sales',
      cta: 'Contact Sales',
      ctaHref: '/contact',
      trial: null,
      popular: false,
      icon: Crown,
      features: [
        'Unlimited AI automations',
        'Custom workflow development',
        'Dedicated account manager',
        'Unlimited team members',
        'Custom integrations',
        'Enterprise-grade security',
        'On-premise deployment options',
        'SLA guarantee',
        'Custom training & onboarding',
      ],
    },
  ],

  bottomTitle: 'Need a custom AI solution?',
  bottomDescription:
    'We work with enterprises to build tailored AI automation systems that fit your unique business requirements and scale with your growth.',
  bottomCTA: 'Schedule a Demo',
  bottomCTAHref: '/demo',
};

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  // Get plan count for responsive grid
  const planCount = config.plans.length;

  return (
    <section className="py-24 bg-background relative overflow-hidden" data-editable="pricing">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50/30 via-background to-yellow-50/30 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 border-red-200 text-red-700 bg-red-50/50"
          >
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg border border-red-100">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all',
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-red-500 to-yellow-500 text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span data-editable="billingMonthly">{config.billingMonthly}</span>
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2',
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-red-500 to-yellow-500 text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span data-editable="billingAnnual">{config.billingAnnual}</span>
              <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">
                <span data-editable="billingAnnualBadge">{config.billingAnnualBadge}</span>
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div
          className={cn(
            'grid gap-8 max-w-7xl mx-auto',
            planCount <= 2 && 'grid-cols-1 md:grid-cols-2 max-w-5xl',
            planCount === 3 && 'grid-cols-1 lg:grid-cols-3',
            planCount >= 4 && 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
          )}
        >
          {config.plans.map((plan, index) => {
            const IconComponent = plan.icon;
            const displayPrice = billingCycle === 'annual' ? plan.annualPrice : plan.price;

            return (
              <Card
                key={index}
                className={cn(
                  'relative overflow-hidden transition-all duration-300 hover:shadow-lg border-2',
                  plan.popular
                    ? 'border-red-200 shadow-lg shadow-red-100/50 lg:scale-105 bg-gradient-to-br from-red-50/30 to-yellow-50/30'
                    : 'border-border/50 hover:border-red-200 bg-white/50 backdrop-blur-sm'
                )}
              >
                {/* Popular Badge */}
                {plan.popular && plan.badge && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-red-500 to-yellow-500 text-white px-4 py-1 shadow-lg border-0">
                      <Star className="size-3 mr-1 fill-current" />
                      <span>{plan.badge}</span>
                    </Badge>
                  </div>
                )}

                <CardHeader className={cn('relative text-center pb-8', plan.popular && 'pt-10')}>
                  {plan.badge && !plan.popular && (
                    <Badge
                      variant="outline"
                      className="mb-4 mx-auto w-fit border-red-200 text-red-700 bg-red-50"
                    >
                      <span>{plan.badge}</span>
                    </Badge>
                  )}

                  {/* Plan Icon */}
                  <div
                    className={cn(
                      'size-12 mx-auto mb-4 rounded-lg flex items-center justify-center',
                      plan.popular
                        ? 'bg-gradient-to-r from-red-500 to-yellow-500 text-white'
                        : 'bg-red-100 text-red-600'
                    )}
                  >
                    <IconComponent className="size-6" />
                  </div>

                  <CardTitle className="text-2xl mb-2">
                    <span>{plan.name}</span>
                  </CardTitle>
                  <CardDescription className="text-base mb-6">
                    <span>{plan.description}</span>
                  </CardDescription>

                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-bold">
                      <span>{displayPrice}</span>
                    </span>
                    {plan.period && (
                      <span className="text-muted-foreground mb-1">
                        <span>{plan.period}</span>
                      </span>
                    )}
                  </div>

                  {/* Annual savings indicator */}
                  {billingCycle === 'annual' && plan.price !== 'Custom' && (
                    <p className="text-sm text-green-600 mt-2">
                      Save $
                      {(parseInt(plan.price.replace('$', '')) -
                        parseInt(plan.annualPrice.replace('$', ''))) *
                        12}
                      /year
                    </p>
                  )}
                </CardHeader>

                <CardContent className="relative space-y-6">
                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div
                          className={cn(
                            'size-5 rounded-full flex items-center justify-center flex-shrink-0',
                            plan.popular
                              ? 'bg-gradient-to-r from-red-500 to-yellow-500'
                              : 'bg-red-100'
                          )}
                        >
                          <Check
                            className={cn('size-3', plan.popular ? 'text-white' : 'text-red-600')}
                          />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    className={cn(
                      'w-full text-base py-6 transition-all duration-300',
                      plan.popular
                        ? 'bg-gradient-to-r from-red-500 to-yellow-500 hover:from-red-600 hover:to-yellow-600 text-white border-0 shadow-lg'
                        : 'border-2 border-red-200 text-red-700 hover:bg-gradient-to-r hover:from-red-500 hover:to-yellow-500 hover:text-white hover:border-transparent'
                    )}
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => navigate(plan.ctaHref)}
                    data-editable-href={`plan${index + 1}CTAHref`}
                    data-href={plan.ctaHref}
                  >
                    {plan.popular && <Zap className="size-4 mr-2" />}
                    <span>{plan.cta}</span>
                  </Button>

                  {/* Trial text */}
                  {plan.trial && (
                    <p className="text-center text-sm text-muted-foreground">
                      <span>{plan.trial}</span>
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            <span data-editable="bottomTitle">{config.bottomTitle}</span>
          </h3>
          <p className="text-muted-foreground mb-6">
            <span data-editable="bottomDescription">{config.bottomDescription}</span>
          </p>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-red-200 text-red-700 hover:bg-gradient-to-r hover:from-red-500 hover:to-yellow-500 hover:text-white hover:border-transparent transition-all duration-300"
            onClick={() => navigate(config.bottomCTAHref)}
            data-editable-href="bottomCTAHref"
            data-href={config.bottomCTAHref}
          >
            <span data-editable="bottomCTA">{config.bottomCTA}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
