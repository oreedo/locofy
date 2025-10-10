import React, { useMemo } from "react";
import { Text, StyleSheet, View, TextInput } from "react-native";
import Vuesaxlineareyeslash from "../assets/vuesaxlineareyeslash.svg";
import {
  Color,
  Border,
  Height,
  Width,
  Padding,
  Gap,
  FontSize,
  LineHeight,
  FontFamily,
} from "../GlobalStyles";

export type PasswordFieldType = {
  password?: string;
  placeholder?: string;

  /** Style props */
  passwordFieldHeight?: number | string;
  passwordFieldPaddingBottom?: number | string;
  confirmInputWidth?: number | string;
  passwordWidth?: number | string;
  enterYourPasswordWidth?: number | string;
};

const getStyleValue = (key: string, value: string | number | undefined) => {
  if (value === undefined) return;
  return { [key]: value === "unset" ? undefined : value };
};
const PasswordField = ({
  passwordFieldHeight,
  passwordFieldPaddingBottom,
  confirmInputWidth,
  password,
  passwordWidth,
  placeholder,
  enterYourPasswordWidth,
}: PasswordFieldType) => {
  const passwordFieldStyle = useMemo(() => {
    return {
      ...getStyleValue("height", passwordFieldHeight),
      ...getStyleValue("paddingBottom", passwordFieldPaddingBottom),
    };
  }, [passwordFieldHeight, passwordFieldPaddingBottom]);

  const confirmInputStyle = useMemo(() => {
    return {
      ...getStyleValue("width", confirmInputWidth),
    };
  }, [confirmInputWidth]);

  const passwordStyle = useMemo(() => {
    return {
      ...getStyleValue("width", passwordWidth),
    };
  }, [passwordWidth]);

  const enterYourPasswordStyle = useMemo(() => {
    return {
      ...getStyleValue("width", enterYourPasswordWidth),
    };
  }, [enterYourPasswordWidth]);

  return (
    <View style={[styles.passwordField, passwordFieldStyle]}>
      <View style={styles.passwordInput}>
        <View style={[styles.confirmInput, confirmInputStyle]}>
          <Text style={[styles.password, passwordStyle]}>{password}</Text>
        </View>
        <View style={[styles.rectangleParent, styles.frameChildLayout]}>
          <View style={[styles.frameChild, styles.frameChildLayout]} />
          <TextInput
            style={[styles.enterYourPassword, enterYourPasswordStyle]}
            placeholder={placeholder}
            placeholderTextColor="#999"
          />
          <Vuesaxlineareyeslash
            style={styles.vuesaxlineareyeSlashIcon}
            width={Width.width_24}
            height={Height.height_24}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  frameChildLayout: {
    borderWidth: 1,
    borderColor: Color.oldColorLINECOLOR,
    borderStyle: "solid",
    backgroundColor: Color.oldColorFFFFFF,
    borderRadius: Border.br_16,
    height: Height.height_56,
    width: Width.width_311,
  },
  passwordField: {
    width: Width.width_327,
    paddingLeft: Padding.padding_16,
    flexDirection: "row",
    height: Height.height_88,
  },
  passwordInput: {
    zIndex: 1,
    gap: Gap.gap_8,
    width: Width.width_311,
    height: Height.height_88,
  },
  confirmInput: {
    width: 82,
    paddingLeft: Padding.padding_15,
    height: Height.height_24,
    flexDirection: "row",
  },
  password: {
    width: 70,
    fontSize: FontSize.fs_14,
    lineHeight: LineHeight.lh_24,
    textTransform: "capitalize",
    fontWeight: "600",
    fontFamily: FontFamily.interSemiBold,
    color: Color.oldColorSecondaryColor3,
    textAlign: "left",
    zIndex: 1,
    height: Height.height_24,
  },
  rectangleParent: {
    paddingHorizontal: Padding.padding_20,
    paddingVertical: Padding.padding_16,
    gap: 126,
    zIndex: 1,
    flexDirection: "row",
  },
  frameChild: {
    display: "none",
  },
  enterYourPassword: {
    width: 121,
    fontFamily: FontFamily.interRegular,
    fontSize: FontSize.fs_12,
    zIndex: 1,
    height: Height.height_24,
  },
  vuesaxlineareyeSlashIcon: {
    width: Width.width_24,
    zIndex: 2,
    height: Height.height_24,
  },
});

export default PasswordField;
