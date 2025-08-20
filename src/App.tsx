import { IonApp, IonContent } from '@ionic/react';
import '@ionic/react/css/core.css';
import './index.css';
import { Button } from '@/components/ui/button';

function App() {
  return (
    <IonApp>
      <IonContent className='flex items-center justify-center h-screen'>
        <h1 className="text-3xl font-bold text-center">Hello, Popup App</h1>
        <Button>Button</Button>
      </IonContent>
    </IonApp>
  );
}

export default App;
