
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Settings, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const RecalibrateButton = () => {
  const [isRecalibrating, setIsRecalibrating] = useState(false);
  const { toast } = useToast();

  const handleRecalibrate = async () => {
    setIsRecalibrating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsRecalibrating(false);
    toast({
      title: "Model Recalibrated",
      description: "Stock optimization model has been successfully updated with latest data.",
    });
  };

  return (
    <Button
      onClick={handleRecalibrate}
      disabled={isRecalibrating}
      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
    >
      {isRecalibrating ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Recalibrating...
        </>
      ) : (
        <>
          <Settings className="mr-2 h-4 w-4" />
          Recalibrate Model
        </>
      )}
    </Button>
  );
};

export default RecalibrateButton;
