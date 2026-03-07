import React from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import Typography from './atoms/Typography';

const dPoint = () => {
  return (
    <View
      style={{
        width: 24,
        height: 10,
        backgroundColor: 'white',
        borderWidth: 3,
        borderRadius: 7,
        borderColor: '#07BAD1'
      }}
    />
  );
};

const lcomp = (text: string) => {
  return <Typography className="text-xs">{text}</Typography>;
};

export default function PowerGeneratedLineChart() {
  const latestData = [
    {
      value: 150,
      labelComponent: () => lcomp('09:10'),
      customDataPoint: dPoint
    },
    {
      value: 190,
      customDataPoint: dPoint
    },
    {
      value: 100,
      labelComponent: () => lcomp('09:30'),
      customDataPoint: dPoint
    },
    {
      value: 220,
      hideDataPoint: true
    },
    {
      value: 200,
      labelComponent: () => lcomp('09:50'),
      customDataPoint: dPoint
    },
    {
      value: 140,
      hideDataPoint: true
    }
  ];

  return (
    <View className="bg-transparent w-56 ml-[-20px] py-0">
      <LineChart
        isAnimated
        curved
        thickness={3}
        // color="#07BAD1"
        color="#1D4ED8"
        maxValue={Math.max(...latestData.map((d) => d.value)) + 20}
        noOfSections={6}
        animateOnDataChange
        animationDuration={1000}
        onDataChangeAnimationDuration={300}
        areaChart
        yAxisTextStyle={{ color: 'lightgray', fontSize: 10 }}
        xAxisIndicesWidth={10}
        yAxisThickness={0}
        xAxisThickness={0}
        data={latestData}
        hideDataPoints
        startFillColor={'#1D4ED8'}
        // startFillColor={'rgb(84,219,234)'}
        // endFillColor={'rgb(84,219,234)'}
        endFillColor={'#1D4Ea8'}
        startOpacity={0.4}
        endOpacity={0.1}
        spacing={40}
        backgroundColor="transparent"
        rulesColor="rgb(24, 24, 27)"
        rulesType="solid"
        initialSpacing={10}
        yAxisColor="transparent"
        xAxisColor="lightgray"
      />
    </View>
  );
}
