import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const EquipmentAlternatives = ({ equipment = [], alternatives = [] }) => {
  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const handleEquipmentSelect = (equipmentItem) => {
    setSelectedEquipment(equipmentItem);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Equipment & Alternatives</h3>
        <Button variant="ghost" size="sm" iconName="Info">
          <Icon name="Info" size={14} />
        </Button>
      </div>
      {/* Required Equipment */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-3">Required Equipment</h4>
        <div className="grid grid-cols-2 gap-3">
          {equipment?.map((item, index) => (
            <div
              key={index}
              className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                selectedEquipment?.id === item?.id
                  ? 'border-primary bg-primary/5' :'border-border bg-card hover:border-border/80'
              }`}
              onClick={() => handleEquipmentSelect(item)}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name={item?.icon} size={20} className="text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item?.name}</p>
                  <p className="text-xs text-muted-foreground">{item?.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Equipment Alternatives */}
      {selectedEquipment && (
        <div className="border-t border-border pt-6">
          <h4 className="text-sm font-medium text-foreground mb-3">
            Alternatives for {selectedEquipment?.name}
          </h4>
          
          <div className="space-y-4">
            {alternatives?.filter(alt => alt?.equipmentId === selectedEquipment?.id)?.map((alternative, index) => (
                <div key={index} className="border border-border rounded-lg p-4 bg-card">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={alternative?.image}
                        alt={alternative?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h5 className="font-medium text-foreground">{alternative?.name}</h5>
                        <div className="flex items-center space-x-1">
                          <Icon name="Star" size={14} className="text-warning fill-current" />
                          <span className="text-xs text-muted-foreground">{alternative?.rating}</span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">
                        {alternative?.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Icon name="DollarSign" size={14} className="text-success" />
                            <span className="text-xs text-success font-medium">
                              {alternative?.costSaving}% cheaper
                            </span>
                          </div>
                          
                          <div className="flex items-center space-x-1">
                            <Icon name="Zap" size={14} className="text-primary" />
                            <span className="text-xs text-muted-foreground">
                              {alternative?.effectiveness}% effective
                            </span>
                          </div>
                        </div>
                        
                        <Button variant="outline" size="sm">
                          Try This
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Instructions */}
                  {alternative?.instructions && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <h6 className="text-xs font-medium text-foreground mb-2">How to use:</h6>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {alternative?.instructions}
                      </p>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
      {/* No Equipment Mode */}
      <div className="border border-dashed border-border rounded-lg p-4 bg-muted/30">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Icon name="Home" size={16} className="text-accent-foreground" />
          </div>
          <h4 className="font-medium text-foreground">No Equipment? No Problem!</h4>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          This tutorial can be adapted for equipment-free training using household items and bodyweight exercises.
        </p>
        
        <Button variant="outline" size="sm" iconName="Play" iconPosition="left">
          View Equipment-Free Version
        </Button>
      </div>
    </div>
  );
};

export default EquipmentAlternatives;