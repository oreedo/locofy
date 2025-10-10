import * as React from "react";
import { StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Component from "../assets/";
import Component1 from "../assets/";
import Component2 from "../assets/";
import {
  Width,
  Padding,
  Height,
  FontSize,
  LineHeight,
  FontFamily,
  Color,
  Gap,
} from "../GlobalStyles";

export type OtherType = {
  /** Variant props */
  type?: string;
};

const Other = ({ type = "Home Indicator" }: OtherType) => {
  return (
    <SafeAreaView style={styles.other}>
      <View style={styles.view}>
        <View
          style={[
            styles.iphoneXstatusBarsstatusBa,
            styles.backgroundRectPosition,
          ]}
        >
          <View style={styles.backgroundRectPosition} />
          <View style={styles.timeStyle}>
            <Text style={styles.time}>9:41</Text>
          </View>
          <View style={styles.iphoneXstatusBarsstatusBaInner}>
            <View style={styles.cellularConnectionParent}>
              <Component
                style={styles.cellularConnectionIcon}
                width={17}
                height={11}
              />
              <Component1 style={styles.wifiIcon} width={15} height={11} />
              <View style={styles.battery}>
                <View style={styles.border} />
                <Component2
                  style={styles.capIcon}
                  width={1}
                  height={Height.height_4}
                />
                <View style={styles.capacity} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  other: {
    flex: 1,
  },
  backgroundRectPosition: {
    zIndex: 0,
    bottom: 0,
    width: Width.width_375,
    right: 0,
    left: 0,
    top: 0,
    position: "absolute",
  },
  view: {
    width: "100%",
    right: -375,
    flexDirection: "row",
    left: 0,
    top: 0,
    position: "absolute",
    height: 44,
    flex: 1,
  },
  iphoneXstatusBarsstatusBa: {
    overflow: "hidden",
    alignItems: "flex-end",
    paddingLeft: 21,
    paddingTop: Padding.padding_12,
    paddingRight: 14,
    paddingBottom: Padding.padding_12,
    gap: 218,
    flexDirection: "row",
    height: 44,
    bottom: 0,
    width: Width.width_375,
  },
  timeStyle: {
    width: 54,
    paddingHorizontal: 0,
    paddingTop: Padding.padding_2,
    paddingBottom: 0,
    zIndex: 3,
    height: Height.height_20,
    flexDirection: "row",
  },
  time: {
    width: 57,
    fontSize: FontSize.fs_14,
    lineHeight: LineHeight.lh_20,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
    textAlign: "center",
    color: Color.colorBlack,
    height: Height.height_20,
  },
  iphoneXstatusBarsstatusBaInner: {
    height: 15,
    justifyContent: "flex-end",
    paddingBottom: 3,
    zIndex: 2,
    width: 67,
  },
  cellularConnectionParent: {
    gap: Gap.gap_5,
    height: 11,
    width: 67,
    flexDirection: "row",
  },
  cellularConnectionIcon: {
    width: 17,
    height: 11,
    color: Color.colorBlack,
  },
  wifiIcon: {
    width: 15,
    height: 11,
    color: Color.colorBlack,
  },
  battery: {
    width: 24,
    height: 11,
  },
  border: {
    right: 2,
    borderRadius: 3,
    borderStyle: "solid",
    borderColor: Color.colorBlack,
    borderWidth: 1,
    width: Width.width_22,
    opacity: 0.35,
    height: 11,
    top: 0,
    position: "absolute",
  },
  capIcon: {
    top: 4,
    width: 1,
    height: Height.height_4,
    color: Color.colorBlack,
    right: 0,
    position: "absolute",
  },
  capacity: {
    top: 2,
    right: 4,
    borderRadius: 1,
    backgroundColor: Color.colorBlack,
    width: Width.width_18,
    height: 7,
    position: "absolute",
  },
});

export default Other;
