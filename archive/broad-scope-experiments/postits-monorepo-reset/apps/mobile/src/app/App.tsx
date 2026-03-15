/* eslint-disable jsx-a11y/accessible-emoji */

import { BottomTabs } from '@client/mobile/ui';
import { NavigationContainer } from '@react-navigation/native';

export const App = () => {
  return (
    <>
      <NavigationContainer>
        <BottomTabs />
      </NavigationContainer>
    </>
  );
};

export default App;
