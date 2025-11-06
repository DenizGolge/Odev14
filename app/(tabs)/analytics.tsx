import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const AnalyticsScreen: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 justify-center items-center bg-white">
      <Text className="text-xl">Analytics Screen</Text>
    </SafeAreaView>
  );
};

export default AnalyticsScreen;