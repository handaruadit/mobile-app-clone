import React, { createContext, useState } from 'react';

export type SettingsContextType = {
  showBottomBar: boolean;
  setShowBottomBar: React.Dispatch<React.SetStateAction<boolean>>;
  language: string;
  gLoading: boolean;
  setGLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

export const SettingsContext = createContext<SettingsContextType>({
  showBottomBar: true,
  setShowBottomBar: () => null,
  language: 'id',
  gLoading: false,
  setGLoading: () => null
});

interface ISettingsProvider {
  children: JSX.Element;
}

export function SettingsProvider({ children }: ISettingsProvider) {
  const [showBottomBar, setShowBottomBar] = useState(true);
  const [language, setLanguage] = useState('en');
  const [gLoading, setGLoading] = useState(false);

  const value = {
    showBottomBar,
    setShowBottomBar: setShowBottomBar,
    language,
    setLanguage,
    gLoading,
    setGLoading
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
