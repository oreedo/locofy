import * as React from "react";
import { ScrollView, Text, StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import Other from "../components/Other";
import Group75 from "../assets/Group-75.svg";
import {
  Color,
  Height,
  StyleVariable,
  LineHeight,
  FontFamily,
  Width,
} from "../GlobalStyles";

const Splash = () => {
  return (
    <ScrollView
      style={styles.splash}
      contentContainerStyle={styles.splashScrollViewContent}
    >
      <Other type="Top bar" />
      <View style={styles.versionArea}>
        <Text style={styles.version234}>Version 2.3.4</Text>
      </View>
      <View style={styles.barPosition}>
        <Group75 style={styles.privacyBarChild} width={771} height={1556} />
        <Image
          style={styles.privacyBackgroundIcon}
          contentFit="cover"
          source={require("../assets/Privacy-Background.png")}
        />
      </View>
      <View style={styles.other}>
        <View style={[styles.homeBarBackground, styles.barPosition]} />
        <View style={styles.homeIndicator} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  splashScrollViewContent: {
    flexDirection: "column",
    paddingTop: 738,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    gap: 14,
    height: 812,
  },
  barPosition: {
    left: 0,
    bottom: 0,
    right: 0,
    top: 0,
    position: "absolute",
  },
  splash: {
    width: "100%",
    backgroundColor: Color.oldColorFFFFFF,
    flex: 1,
    maxWidth: "100%",
  },
  versionArea: {
    width: 231,
    justifyContent: "flex-end",
    paddingRight: 143,
    flexDirection: "row",
    height: Height.height_24,
  },
  version234: {
    width: 91,
    fontSize: StyleVariable.typographyFontSizeTextSm,
    lineHeight: LineHeight.lh_24,
    fontFamily: FontFamily.interRegular,
    color: Color.primary600,
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    height: Height.height_24,
  },
  privacyBarChild: {
    top: -391,
    left: -225,
    width: 771,
    height: 1556,
    position: "absolute",
  },
  privacyBackgroundIcon: {
    top: 375,
    left: 85,
    width: 205,
    height: 62,
    position: "absolute",
    zIndex: 1,
  },
  other: {
    height: 36,
    zIndex: 2,
    width: Width.width_375,
    flexDirection: "row",
  },
  homeBarBackground: {
    zIndex: 0,
    width: Width.width_375,
  },
  homeIndicator: {
    width: 134,
    bottom: 8,
    left: 120,
    borderRadius: 100,
    backgroundColor: Color.neutral1001,
    height: 5,
    position: "absolute",
    zIndex: 1,
  },
});

export default Splash;
