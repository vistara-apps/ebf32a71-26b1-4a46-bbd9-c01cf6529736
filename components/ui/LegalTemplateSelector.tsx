'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './Card';
import { Button } from './Button';
import { cn } from '@/lib/utils';
import { ContractTemplateType } from '@/lib/types';
import { CONTRACT_TEMPLATES } from '@/lib/constants';
import { FileText, Shield, Ban, AlertTriangle } from 'lucide-react';

interface LegalTemplateSelectorProps {
  selectedTemplate?: ContractTemplateType;
  onTemplateSelect: (template: ContractTemplateType) => void;
  variant?: 'compact' | 'detailed';
  className?: string;
}

const templateIcons = {
  consent_revocation: Ban,
  evidence_preservation: Shield,
  temporary_restraining: AlertTriangle,
  property_rights: FileText,
  contract_termination: FileText,
  custom: FileText,
};

const templateColors = {
  consent_revocation: 'text-red-600',
  evidence_preservation: 'text-blue-600',
  temporary_restraining: 'text-orange-600',
  property_rights: 'text-green-600',
  contract_termination: 'text-purple-600',
  custom: 'text-gray-600',
};

export function LegalTemplateSelector({
  selectedTemplate,
  onTemplateSelect,
  variant = 'detailed',
  className
}: LegalTemplateSelectorProps) {
  const [hoveredTemplate, setHoveredTemplate] = useState<ContractTemplateType | null>(null);

  if (variant === 'compact') {
    return (
      <div className={cn('grid grid-cols-2 gap-3 md:grid-cols-3', className)}>
        {Object.entries(CONTRACT_TEMPLATES).map(([key, template]) => {
          const templateType = key as ContractTemplateType;
          const Icon = templateIcons[templateType];
          const isSelected = selectedTemplate === templateType;

          return (
            <Card
              key={templateType}
              variant={isSelected ? 'outlined' : 'default'}
              className={cn(
                'cursor-pointer transition-all hover:shadow-md',
                isSelected && 'ring-2 ring-primary'
              )}
              onClick={() => onTemplateSelect(templateType)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Icon className={cn('h-6 w-6', templateColors[templateType])} />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate">{template.title}</h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {template.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      {Object.entries(CONTRACT_TEMPLATES).map(([key, template]) => {
        const templateType = key as ContractTemplateType;
        const Icon = templateIcons[templateType];
        const isSelected = selectedTemplate === templateType;
        const isHovered = hoveredTemplate === templateType;

        return (
          <Card
            key={templateType}
            variant={isSelected ? 'outlined' : 'interactive'}
            className={cn(
              'cursor-pointer transition-all',
              isSelected && 'ring-2 ring-primary',
              isHovered && !isSelected && 'shadow-lg'
            )}
            onClick={() => onTemplateSelect(templateType)}
            onMouseEnter={() => setHoveredTemplate(templateType)}
            onMouseLeave={() => setHoveredTemplate(null)}
          >
            <CardHeader>
              <div className="flex items-start space-x-4">
                <div className={cn(
                  'rounded-lg p-2',
                  isSelected ? 'bg-primary/10' : 'bg-muted'
                )}>
                  <Icon className={cn('h-6 w-6', templateColors[templateType])} />
                </div>
                <div className="flex-1 space-y-1">
                  <CardTitle className="text-lg">{template.title}</CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </div>
                <Button
                  variant={isSelected ? 'primary' : 'outline'}
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTemplateSelect(templateType);
                  }}
                >
                  {isSelected ? 'Selected' : 'Select'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">
                <strong>Required fields:</strong> {template.requiredFields.join(', ')}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

