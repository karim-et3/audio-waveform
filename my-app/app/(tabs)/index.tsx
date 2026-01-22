import React, { useState } from "react";
import { Button, Text, TouchableOpacity, View } from "react-native";
import Sound, {
  createSound,
  RecordBackType,
  useSound
} from "react-native-nitro-sound";
import Animated from "react-native-reanimated";

export default function index() {
  const soundA = createSound();
  const [height, setHeight] = useState<Array<number>>([]);
  // const recorder = new AudioRecorder({
  //   sampleRate: 16000,
  //   bufferLengthInSamples: 16000
  // });
  // recorder.onAudioReady((event) => {
  //   const { buffer, numFrames, when } = event;

  //   console.log(
  //     "Audio recorder buffer ready:",
  //     buffer.duration,
  //     numFrames,
  //     when
  //   );
  // });

  const addItem = (newHeight: number) => {
    setHeight((prev) => [...prev, newHeight]);
  };
  const onStartRecord = async () => {
    // Set up recording progress listener
    Sound.addRecordBackListener((e: RecordBackType) => {
      if (e.currentMetering) {
        const item = (e.currentMetering + 70) * 1.2;
        addItem(item);
        console.log(
          "Recording progress:",
          e.currentPosition,
          e.currentMetering,
          parseInt(`${e.currentMetering}`),
          item
        );
      }
      // setRecordSecs(e.currentPosition);
      // setRecordTime(Sound.mmssss(Math.floor(e.currentPosition)));
    });

    const result = await Sound.startRecorder(
      undefined,
      undefined,
      // {
      //   OutputFormatAndroid: OutputFormatAndroidType.WEBM,
      //   AudioEncoderAndroid: AudioEncoderAndroidType.AAC
      // },
      true
    );
    console.log("Recording started:", result);
  };

  const onStopRecord = async () => {
    const result = await Sound.stopRecorder();
    Sound.removeRecordBackListener();
    console.log("Recording stopped:", result);
  };

  const {
    sound,
    state,
    startPlayer,
    pausePlayer,
    resumePlayer,
    stopPlayer,
    seekToPlayer,
    mmssss
  } = useSound({
    subscriptionDuration: 0.05 // 50ms updates
  });

  return (
    <View>
      {/* <TouchableOpacity
        onPress={() => {
          recorder.start();
        }}
      >
        <Text style={{ backgroundColor: "orange", width: 400, height: 30 }}>
          START
        </Text>
      </TouchableOpacity> */}
      <View>
        <Text>
          {mmssss(Math.floor(state.currentPosition))} /{" "}
          {mmssss(Math.floor(state.duration))}
        </Text>
        <Button
          title="Play"
          onPress={() => {
            startPlayer(
              "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            );
            sound.addRecordBackListener((e) => {
              console.log(
                "Recording progress:",
                e.currentPosition,
                e.currentMetering
              );
              if (e.currentMetering) {
                const item = (e.currentMetering + 70) * 1.2;
                addItem(item);
              }
            });
          }}
        />
        <Button title="Pause" onPress={pausePlayer} />
        <Button title="Resume" onPress={resumePlayer} />
        <Button title="Stop" onPress={stopPlayer} />
        <Button title="Seek 10s" onPress={() => seekToPlayer(10_000)} />
      </View>
      <View style={{ height: 30 }} />
      <TouchableOpacity
        onPress={async () => {
          try {
            onStartRecord();
          } catch (error) {
            console.log("error", error);
          }
        }}
      >
        <Text style={{ backgroundColor: "blue", height: 30, width: 300 }}>
          RECORD
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={async () => {
          try {
            onStopRecord();
          } catch (error) {
            console.log("error", error);
          }
        }}
      >
        <Text style={{ backgroundColor: "yellow", height: 30, width: 300 }}>
          STOP
        </Text>
      </TouchableOpacity>
      <View
        style={{
          height: 400,
          width: "100%",
          backgroundColor: "grey",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          overflow: "hidden",
          gap: 3
        }}
      >
        {height.map((e) => {
          return (
            <Animated.View
              // entering={ZoomIn}
              key={Math.random()}
              style={{
                width: 5,
                height: e,
                backgroundColor: "red"
              }}
            />
          );
        })}
      </View>
    </View>
  );
}
