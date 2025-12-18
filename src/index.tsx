import { createRoot } from 'react-dom/client';
import './globals.css';
import { Textarea } from './components/ui/textarea';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Button } from './components/ui/button';
import { useState } from 'react';

createRoot(document.getElementById('root')!).render(<App />);

function App() {
  const defaultSymbolsList = `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,;:!?"'-_()[]{}«»+-*/=<>%`;

  const [symbolsList, setSymbolsList] = useState<string>(() => {
    return (
      window.localStorage.getItem('cached-symbols-list') ?? defaultSymbolsList
    );
  });

  const handleSymbolsListUpdate = (symbolsList: string) => {
    setSymbolsList(symbolsList);
    window.localStorage.setItem('cached-symbols-list', symbolsList);
  };

  const [testString, setTestString] = useState<string>();

  return (
    <div className="w-full min-h-dvh  flex justify-center pt-8 pb-8">
      <div className="w-[80vw] gap-6 flex flex-col">
        <div className="flex flex-col gap-2">
          <Label>Symbols list</Label>
          <Input
            value={symbolsList}
            onChange={i => handleSymbolsListUpdate(i.currentTarget.value)}
          />
          <div className="flex gap-2">
            <Button
              className="w-fit"
              variant={'outline'}
              onClick={() => {
                const symbols = symbolsList.split('');

                let str = '';
                for (let ch1 of symbols) {
                  for (let ch2 of symbols) {
                    str += ch1 + ch2 + ' ';
                  }
                  str += ` 
`;
                }
                setTestString(str);
              }}
            >
              Generate test string
            </Button>

            <Button
              className="w-fit"
              variant={'outline'}
              onClick={() => handleSymbolsListUpdate(defaultSymbolsList)}
            >
              Reset to default test string
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2 h-full">
          <Label>Test string</Label>
          <Textarea className="h-full" value={testString} />
        </div>
      </div>
    </div>
  );
}
