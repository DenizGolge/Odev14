import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const MoreScreen: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 justify-center items-center bg-white">
      <Text className="text-xl">More Screen</Text>
    </SafeAreaView>
  );
};

export default MoreScreen;