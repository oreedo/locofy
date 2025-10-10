import * as React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import {
  Width,
  Border,
  Color,
  Height,
  Padding,
  FontSize,
  LineHeight,
  FontFamily,
} from "../GlobalStyles";

const FrameComponent = () => {
  return (
    <Pressable style={styles.nextWrapper}>
      <Text style={styles.next}>create account</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  nextWrapper: {
    width: Width.width_311,
    borderRadius: Border.br_15,
    backgroundColor: Color.oldColorSecondaryColor2,
    height: Height.height_56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 73,
    paddingVertical: Padding.padding_18,
  },
  next: {
    height: Height.height_24,
    width: 109,
    fontSize: FontSize.fs_14,
    lineHeight: LineHeight.lh_24,
    textTransform: "capitalize",
    fontWeight: "600",
    fontFamily: FontFamily.interSemiBold,
    color: Color.oldColorFFFFFF,
    textAlign: "center",
  },
});

export default FrameComponent;
