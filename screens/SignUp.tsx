import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  TextInput,
  Linking,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { Image } from "expo-image";
import { Checkbox } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import Mimenu from "../assets/mimenu.svg";
import Group770784 from "../assets/group-770784.svg";
import Group2147224197 from "../assets/group-2147224197.svg";
import Group2147224199 from "../assets/group-2147224199.svg";
import Materialsymbolslightinfooutline from "../assets/materialsymbolslightinfooutline.svg";
import PasswordField from "../components/PasswordField";
import Materialsymbolslightinfooutline1 from "../assets/materialsymbolslightinfooutline1.svg";
import FrameComponent from "../components/FrameComponent";
import Vector6 from "../assets/vector-6.svg";
import Icon1 from "../assets/icon1.svg";
import {
  Padding,
  Color,
  FontFamily,
  FontSize,
  Gap,
  Height,
  LineHeight,
  Width,
  Border,
} from "../GlobalStyles";

const SignUp = () => {
  const [frameCheckboxchecked, setFrameCheckboxchecked] = useState(false);

  return (
    <SafeAreaView style={styles.signUpFlexBox}>
      <KeyboardAvoidingView
        style={styles.signUpFlexBox}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={[styles.scrollview, styles.signUpFlexBox]}
          contentContainerStyle={styles.signUpScrollViewContent}
        >
          <View style={styles.header}>
            <View style={styles.title}>
              <Image
                style={styles.logoIcon}
                contentFit="cover"
                source={require("../assets/logo.png")}
              />
              <Mimenu
                style={styles.mimenuIcon}
                width={Width.width_24}
                height={Height.height_24}
              />
            </View>
          </View>
          <View style={styles.signUpInner}>
            <View style={styles.frameParent}>
              <View
                style={[
                  styles.welcomeBackToPrisWrapper,
                  styles.wrapperSpaceBlock2,
                ]}
              >
                <Text style={[styles.welcomeBackTo, styles.orTypo1]}>
                  Get Started with Rentek
                </Text>
              </View>
              <View
                style={[
                  styles.weAreLoremIpsumTWrapper,
                  styles.wrapperSpaceBlock2,
                ]}
              >
                <Text style={[styles.weAreLorem, styles.haveFlexBox]}>
                  Sign up to start renting equipment with ease.
                </Text>
              </View>
              <View style={styles.baseParent}>
                <View style={styles.base} />
                <View style={styles.signInButtonWrapper}>
                  <View style={styles.signInButton}>
                    <Text style={[styles.signIn, styles.orTypo1]}>Sign up</Text>
                    <View style={styles.alreadyHaveAnAccoParent}>
                      <Text style={[styles.alreadyHaveAn, styles.haveFlexBox]}>
                        Already have an account?
                      </Text>
                      <View style={[styles.text, styles.textLayout]}>
                        <Text style={[styles.signUpSignIn, styles.signTypo]}>
                          Sign In
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View style={styles.line} />
                <View style={styles.accountType}>
                  <View style={[styles.frameGroup, styles.frameCommon]}>
                    <View
                      style={[
                        styles.selectAccountTypeWrapper,
                        styles.emailInputSpaceBlock,
                      ]}
                    >
                      <Text
                        style={[styles.selectAccountType, styles.emailTypo]}
                      >
                        Select Account Type
                      </Text>
                    </View>
                    <View style={styles.frameContainer}>
                      <View style={styles.rectangleParent}>
                        <View style={styles.frameChild} />
                        <View
                          style={[
                            styles.frameWrapper,
                            styles.wrapperSpaceBlock2,
                          ]}
                        >
                          <Group770784
                            style={[styles.frameItem, styles.emailLayout]}
                            width={Width.width_40}
                            height={Height.height_40}
                          />
                        </View>
                        <Text style={[styles.individual, styles.orTypo]}>
                          individual
                        </Text>
                        <View style={styles.renterWrapper}>
                          <Text style={styles.renter}>Renter</Text>
                        </View>
                      </View>
                      <View
                        style={[styles.rectangleGroup, styles.rectangleLayout]}
                      >
                        <View style={styles.frameChild} />
                        <View
                          style={[
                            styles.frameWrapper,
                            styles.wrapperSpaceBlock2,
                          ]}
                        >
                          <Group2147224197
                            style={[styles.frameItem, styles.emailLayout]}
                            width={Width.width_40}
                            height={Height.height_40}
                          />
                        </View>
                        <Text style={[styles.company, styles.orTypo]}>
                          company
                        </Text>
                        <View
                          style={[
                            styles.ownerWrapper,
                            styles.wrapperSpaceBlock1,
                          ]}
                        >
                          <Text style={styles.renter}>Owner</Text>
                        </View>
                      </View>
                      <View
                        style={[
                          styles.rectangleContainer,
                          styles.rectangleLayout,
                        ]}
                      >
                        <View style={styles.frameChild} />
                        <View
                          style={[
                            styles.signUpFrameWrapper,
                            styles.wrapperSpaceBlock1,
                          ]}
                        >
                          <Group2147224199
                            style={[styles.frameItem, styles.emailLayout]}
                            width={Width.width_40}
                            height={Height.height_40}
                          />
                        </View>
                        <Text style={[styles.freelancer, styles.orTypo]}>
                          freelancer
                        </Text>
                        <View
                          style={[styles.ownerContainer, styles.textLayout]}
                        >
                          <Text style={styles.renter}>Owner</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
                <View style={styles.frameWrapper2}>
                  <View style={styles.emailInputParent}>
                    <View
                      style={[styles.emailInput, styles.emailInputSpaceBlock]}
                    >
                      <Text style={[styles.email, styles.emailLayout]}>
                        email
                      </Text>
                    </View>
                    <TextInput
                      style={[
                        styles.groupTextinput,
                        styles.socialButtonsLayout,
                      ]}
                      placeholder="Enter your Email address"
                      placeholderTextColor="#999"
                    />
                    <View
                      style={[
                        styles.materialSymbolsLightinfoOuParent,
                        styles.requirementLayout,
                      ]}
                    >
                      <Materialsymbolslightinfooutline
                        style={[
                          styles.materialSymbolsLightinfoOuIcon,
                          styles.materialIconLayout,
                        ]}
                        width={Width.width_14}
                        height={Height.height_14}
                      />
                      <View
                        style={[
                          styles.pleaseEnterAValidEmailWrapper,
                          styles.wrapperSpaceBlock,
                        ]}
                      >
                        <Text
                          style={[styles.pleaseEnterA, styles.pleaseEnterATypo]}
                        >
                          Please enter a valid email.
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <PasswordField
                  password="password"
                  placeholder="Enter your password"
                />
                <PasswordField
                  passwordFieldHeight={97}
                  passwordFieldPaddingBottom={9}
                  confirmInputWidth={140}
                  password="Confirm password"
                  passwordWidth={128}
                  placeholder="Enter your Confirm password"
                  enterYourPasswordWidth={170}
                />
                <View style={styles.passwordValidation}>
                  <View style={styles.passwordCheck}>
                    <View style={styles.passwordRequirements}>
                      <View
                        style={[
                          styles.lengthValidation,
                          styles.requirementLayout,
                        ]}
                      >
                        <Materialsymbolslightinfooutline1
                          style={[
                            styles.signUpMaterialSymbolsLightinfoOuIcon,
                            styles.materialIconLayout,
                          ]}
                          width={Width.width_14}
                          height={Height.height_14}
                        />
                        <View
                          style={[
                            styles.passwordShouldIncludeAMiniWrapper,
                            styles.wrapperSpaceBlock,
                          ]}
                        >
                          <Text
                            style={[
                              styles.passwordShouldInclude,
                              styles.pleaseEnterATypo,
                            ]}
                          >{`Password should include a minimum of 8 characters `}</Text>
                        </View>
                      </View>
                      <View
                        style={[
                          styles.requirementIcons,
                          styles.requirementLayout,
                        ]}
                      >
                        <Materialsymbolslightinfooutline1
                          style={[
                            styles.signUpMaterialSymbolsLightinfoOuIcon,
                            styles.materialIconLayout,
                          ]}
                          width={Width.width_14}
                          height={Height.height_14}
                        />
                        <Text
                          style={[
                            styles.signUpPasswordShouldInclude,
                            styles.passwordTypo,
                          ]}
                        >
                          Password should include at least 1 digit.
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.signUpRequirementIcons,
                          styles.requirementLayout,
                        ]}
                      >
                        <Materialsymbolslightinfooutline1
                          style={[
                            styles.signUpMaterialSymbolsLightinfoOuIcon,
                            styles.materialIconLayout,
                          ]}
                          width={Width.width_14}
                          height={Height.height_14}
                        />
                        <Text
                          style={[
                            styles.passwordShouldInclude2,
                            styles.passwordTypo,
                          ]}
                        >
                          Password should include at least 1 uppercase letter.
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.requirementIcons2,
                          styles.requirementLayout,
                        ]}
                      >
                        <Materialsymbolslightinfooutline1
                          style={[
                            styles.signUpMaterialSymbolsLightinfoOuIcon,
                            styles.materialIconLayout,
                          ]}
                          width={Width.width_14}
                          height={Height.height_14}
                        />
                        <Text
                          style={[
                            styles.passwordShouldInclude3,
                            styles.passwordTypo,
                          ]}
                        >
                          Password should include at least 1 lowercase letter.
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.requirementIcons3,
                          styles.requirementLayout,
                        ]}
                      >
                        <Materialsymbolslightinfooutline1
                          style={[
                            styles.signUpMaterialSymbolsLightinfoOuIcon,
                            styles.materialIconLayout,
                          ]}
                          width={Width.width_14}
                          height={Height.height_14}
                        />
                        <Text
                          style={[
                            styles.passwordShouldInclude4,
                            styles.passwordTypo,
                          ]}
                        >
                          Password should include at least 1 special character
                          (e.g., !, @, #, $).
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.line} />
                  <View
                    style={[styles.accountStatus, styles.accountStatusLayout]}
                  >
                    <View
                      style={[
                        styles.signUpFrameParent,
                        styles.accountStatusLayout,
                      ]}
                    >
                      <View style={styles.wrapper}>
                        <Checkbox
                          status={
                            frameCheckboxchecked ? "checked" : "unchecked"
                          }
                          onPress={() =>
                            setFrameCheckboxchecked(!frameCheckboxchecked)
                          }
                        />
                      </View>
                      <Text
                        style={[
                          styles.dontHaveAnContainer,
                          styles.groupTextinputTypo,
                        ]}
                      >
                        <Text style={styles.signUpDontHaveAnContainer}>
                          <Text
                            style={styles.youAgreeTo}
                          >{`You agree to Rentek’s `}</Text>
                          <Text
                            style={[styles.privacyPolicy, styles.signTypo1]}
                          >
                            Privacy Policy
                          </Text>
                          <Text style={styles.youAgreeTo}>{`  and `}</Text>
                          <Text
                            style={[styles.privacyPolicy, styles.signTypo1]}
                          >
                            Terms of Service
                          </Text>
                          <Text style={styles.youAgreeTo}>
                            {" "}
                            by continuing to do so.
                          </Text>
                        </Text>
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.instanceWrapper}>
                  <FrameComponent />
                </View>
                <View style={styles.socialAuth}>
                  <View style={styles.authDividersParent}>
                    <View style={styles.authDividers}>
                      <Vector6 style={styles.authDividersChild} width={128} />
                      <Text style={[styles.or, styles.orTypo]}>or</Text>
                      <Vector6 style={styles.authDividersChild} width={128} />
                    </View>
                    <View
                      style={[styles.socialButtons, styles.socialButtonsLayout]}
                    >
                      <View style={styles.iconParentLayout}>
                        <View style={styles.iconParentLayout}>
                          <View
                            style={[styles.iconParent, styles.iconParentLayout]}
                          >
                            <Icon1
                              style={styles.icon}
                              width={20}
                              height={Height.height_20}
                            />
                            <View style={styles.continueWithGoogleWrapper}>
                              <Text
                                style={[
                                  styles.continueWithGoogle,
                                  styles.orTypo,
                                ]}
                              >
                                continue with Google
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  signUpScrollViewContent: {
    flexDirection: "column",
    paddingBottom: 20,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    gap: 20,
    height: 1217,
  },
  signUpFlexBox: {
    flex: 1,
    width: "100%",
  },
  wrapperSpaceBlock2: {
    paddingLeft: Padding.padding_8,
    flexDirection: "row",
  },
  orTypo1: {
    color: Color.oldColorSecondaryColor3,
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
  },
  haveFlexBox: {
    display: "flex",
    alignItems: "center",
  },
  textLayout: {
    width: 46,
    flexDirection: "row",
  },
  signTypo: {
    fontSize: FontSize.fs_14,
    color: Color.oldColorPrimaryColors2,
  },
  frameCommon: {
    gap: Gap.gap_8,
    zIndex: 1,
  },
  emailInputSpaceBlock: {
    paddingLeft: Padding.padding_15,
    height: Height.height_24,
    flexDirection: "row",
  },
  emailTypo: {
    lineHeight: LineHeight.lh_24,
    fontSize: FontSize.fs_14,
    textAlign: "left",
    color: Color.oldColorSecondaryColor3,
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
    textTransform: "capitalize",
    height: Height.height_24,
  },
  emailLayout: {
    width: Width.width_40,
    zIndex: 1,
  },
  orTypo: {
    textAlign: "center",
    fontSize: FontSize.fs_12,
  },
  rectangleLayout: {
    paddingVertical: Padding.padding_10,
    gap: Gap.gap_6,
    borderWidth: 1,
    borderColor: Color.oldColorLINECOLOR,
    borderRadius: Border.br_16,
    width: Width.width_97,
    height: Height.height_100,
    backgroundColor: Color.oldColorFFFFFF,
    borderStyle: "solid",
  },
  wrapperSpaceBlock1: {
    paddingLeft: Padding.padding_11,
    flexDirection: "row",
  },
  socialButtonsLayout: {
    height: Height.height_56,
    borderWidth: 1,
    borderColor: Color.oldColorLINECOLOR,
    borderRadius: Border.br_16,
    width: Width.width_311,
    backgroundColor: Color.oldColorFFFFFF,
    borderStyle: "solid",
  },
  requirementLayout: {
    height: Height.height_14,
    gap: Gap.gap_5,
    flexDirection: "row",
  },
  materialIconLayout: {
    width: Width.width_14,
    height: Height.height_14,
    zIndex: 1,
  },
  wrapperSpaceBlock: {
    paddingTop: Padding.padding_1,
    height: 13,
  },
  pleaseEnterATypo: {
    fontSize: FontSize.fs_9,
    lineHeight: LineHeight.lh_12,
    zIndex: 1,
    fontFamily: FontFamily.interRegular,
    textAlign: "left",
  },
  passwordTypo: {
    lineHeight: 25,
    fontSize: FontSize.fs_9,
    color: Color.oldColorSecondaryColor2,
    zIndex: 1,
    display: "flex",
    fontFamily: FontFamily.interRegular,
    textAlign: "left",
    alignItems: "center",
  },
  accountStatusLayout: {
    height: 52,
    flexDirection: "row",
  },
  groupTextinputTypo: {
    fontSize: FontSize.fs_12,
    zIndex: 1,
  },
  signTypo1: {
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
  },
  iconParentLayout: {
    width: 153,
    height: Height.height_20,
    flexDirection: "row",
  },
  scrollview: {
    backgroundColor: Color.colorWhitesmoke100,
    maxWidth: "100%",
  },
  header: {
    width: Width.width_375,
    height: 70,
    borderColor: Color.colorGainsboro,
    borderBottomWidth: 1,
    paddingLeft: 29,
    paddingTop: 23,
    paddingRight: 24,
    paddingBottom: 23,
    flexDirection: "row",
    overflow: "hidden",
    borderStyle: "solid",
  },
  title: {
    width: 321,
    justifyContent: "space-between",
    gap: 20,
    alignItems: "center",
    flexDirection: "row",
  },
  logoIcon: {
    width: 79,
    height: Height.height_24,
  },
  mimenuIcon: {
    width: Width.width_24,
    color: Color.colorBlack,
    height: Height.height_24,
  },
  signUpInner: {
    width: 359,
    paddingLeft: Padding.padding_16,
    height: 1107,
    zIndex: null,
    flexDirection: "row",
  },
  frameParent: {
    gap: Gap.gap_10,
    width: Width.width_343,
    height: 1107,
    zIndex: null,
  },
  welcomeBackToPrisWrapper: {
    height: 34,
    width: 335,
    paddingLeft: Padding.padding_8,
    zIndex: null,
  },
  welcomeBackTo: {
    width: 330,
    lineHeight: 34,
    textAlign: "left",
    textTransform: "capitalize",
    fontSize: FontSize.fs_24,
    color: Color.oldColorSecondaryColor3,
    height: 34,
  },
  weAreLoremIpsumTWrapper: {
    height: 32,
    paddingBottom: 6,
    width: 335,
    paddingLeft: Padding.padding_8,
    zIndex: null,
  },
  weAreLorem: {
    color: Color.oldColorPrimaryColors2,
    fontFamily: FontFamily.interRegular,
    lineHeight: LineHeight.lh_26,
    display: "flex",
    textAlign: "left",
    fontSize: FontSize.fs_14,
    width: Width.width_327,
  },
  baseParent: {
    paddingTop: Padding.padding_16,
    paddingBottom: 45,
    gap: 15,
    backgroundColor: Color.oldColorFFFFFF,
    borderRadius: Border.br_12,
    height: 1021,
    width: Width.width_343,
  },
  base: {
    display: "none",
    backgroundColor: Color.oldColorFFFFFF,
    borderRadius: Border.br_12,
    height: 1021,
    width: Width.width_343,
  },
  signInButtonWrapper: {
    width: 237,
    height: 63,
    paddingBottom: 5,
    paddingLeft: Padding.padding_16,
    flexDirection: "row",
  },
  signInButton: {
    height: 58,
    gap: 12,
    zIndex: 1,
    width: 221,
  },
  signIn: {
    width: 94,
    height: 29,
    zIndex: 1,
    textAlign: "left",
    textTransform: "capitalize",
    fontSize: FontSize.fs_24,
    color: Color.oldColorSecondaryColor3,
  },
  alreadyHaveAnAccoParent: {
    gap: 1,
    height: 17,
    width: 221,
    flexDirection: "row",
  },
  alreadyHaveAn: {
    width: 174,
    height: 17,
    zIndex: 1,
    color: Color.oldColorPrimaryColors2,
    fontFamily: FontFamily.interRegular,
    fontSize: FontSize.fs_14,
    textAlign: "left",
  },
  text: {
    height: 17,
    zIndex: 1,
    overflow: "hidden",
  },
  signUpSignIn: {
    width: 50,
    height: 17,
    color: Color.oldColorPrimaryColors2,
    textAlign: "left",
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
  },
  line: {
    backgroundColor: Color.oldColorLINECOLOR,
    height: Height.height_1,
    zIndex: 1,
    width: Width.width_343,
  },
  accountType: {
    height: 132,
    width: Width.width_327,
    paddingLeft: Padding.padding_16,
    flexDirection: "row",
  },
  frameGroup: {
    width: Width.width_311,
    height: 132,
  },
  selectAccountTypeWrapper: {
    width: 156,
  },
  selectAccountType: {
    width: 144,
    zIndex: 1,
  },
  frameContainer: {
    height: Height.height_100,
    width: Width.width_311,
    zIndex: 1,
    gap: Gap.gap_10,
    flexDirection: "row",
  },
  rectangleParent: {
    paddingLeft: 21,
    paddingTop: Padding.padding_10,
    paddingRight: Padding.padding_20,
    paddingBottom: Padding.padding_10,
    gap: Gap.gap_6,
    borderWidth: 1,
    borderColor: Color.oldColorLINECOLOR,
    borderRadius: Border.br_16,
    width: Width.width_97,
    height: Height.height_100,
    backgroundColor: Color.oldColorFFFFFF,
    borderStyle: "solid",
  },
  frameChild: {
    borderWidth: 1,
    borderColor: Color.oldColorLINECOLOR,
    borderRadius: Border.br_16,
    width: Width.width_97,
    height: Height.height_100,
    display: "none",
    backgroundColor: Color.oldColorFFFFFF,
    borderStyle: "solid",
  },
  frameWrapper: {
    width: Width.width_48,
    height: Height.height_40,
  },
  frameItem: {
    color: Color.colorWhitesmoke200,
    height: Height.height_40,
  },
  individual: {
    width: 59,
    fontFamily: FontFamily.interMedium,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: LineHeight.lh_16,
    height: Height.height_16,
    zIndex: 1,
    color: Color.oldColorSecondaryColor3,
    textTransform: "capitalize",
  },
  renterWrapper: {
    width: 44,
    paddingLeft: Padding.padding_12,
    height: Height.height_12,
    flexDirection: "row",
  },
  renter: {
    width: 35,
    fontSize: FontSize.fs_10,
    color: Color.oldColorSecondaryColor2,
    lineHeight: LineHeight.lh_12,
    height: Height.height_12,
    textAlign: "center",
    zIndex: 1,
    fontFamily: FontFamily.interRegular,
    textTransform: "capitalize",
  },
  rectangleGroup: {
    paddingHorizontal: 21,
  },
  company: {
    width: 58,
    fontFamily: FontFamily.interMedium,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: LineHeight.lh_16,
    height: Height.height_16,
    zIndex: 1,
    color: Color.oldColorSecondaryColor3,
    textTransform: "capitalize",
  },
  ownerWrapper: {
    width: 43,
    height: Height.height_12,
  },
  rectangleContainer: {
    paddingHorizontal: Padding.padding_18,
  },
  signUpFrameWrapper: {
    width: 51,
    height: Height.height_40,
  },
  freelancer: {
    width: 64,
    fontFamily: FontFamily.interMedium,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: LineHeight.lh_16,
    height: Height.height_16,
    zIndex: 1,
    color: Color.oldColorSecondaryColor3,
    textTransform: "capitalize",
  },
  ownerContainer: {
    paddingLeft: 14,
    height: Height.height_12,
  },
  frameWrapper2: {
    height: 112,
    width: Width.width_327,
    paddingLeft: Padding.padding_16,
    flexDirection: "row",
  },
  emailInputParent: {
    gap: 9,
    height: 112,
    width: Width.width_311,
    zIndex: 1,
  },
  emailInput: {
    width: 52,
  },
  email: {
    lineHeight: LineHeight.lh_24,
    fontSize: FontSize.fs_14,
    textAlign: "left",
    color: Color.oldColorSecondaryColor3,
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
    textTransform: "capitalize",
    height: Height.height_24,
  },
  groupTextinput: {
    paddingHorizontal: Padding.padding_20,
    paddingVertical: Padding.padding_16,
    fontSize: FontSize.fs_12,
    zIndex: 1,
    fontFamily: FontFamily.interRegular,
    flexDirection: "row",
  },
  materialSymbolsLightinfoOuParent: {
    width: 130,
    gap: Gap.gap_5,
  },
  materialSymbolsLightinfoOuIcon: {
    color: Color.colorGray,
  },
  pleaseEnterAValidEmailWrapper: {
    width: 111,
  },
  pleaseEnterA: {
    width: 114,
    color: Color.colorGray,
    height: Height.height_12,
    display: "flex",
    alignItems: "center",
  },
  passwordValidation: {
    height: 187,
    paddingBottom: Padding.padding_12,
    gap: Gap.gap_16,
    width: Width.width_343,
  },
  passwordCheck: {
    height: 90,
    width: Width.width_327,
    paddingLeft: Padding.padding_16,
    flexDirection: "row",
  },
  passwordRequirements: {
    height: 90,
    gap: Gap.gap_5,
    width: Width.width_311,
    zIndex: null,
  },
  lengthValidation: {
    width: 242,
    gap: Gap.gap_5,
    zIndex: 1,
  },
  signUpMaterialSymbolsLightinfoOuIcon: {
    color: Color.oldColorSecondaryColor2,
  },
  passwordShouldIncludeAMiniWrapper: {
    width: 223,
  },
  passwordShouldInclude: {
    width: 223,
    color: Color.oldColorSecondaryColor2,
  },
  requirementIcons: {
    width: 197,
    gap: Gap.gap_5,
    zIndex: 1,
  },
  signUpPasswordShouldInclude: {
    width: 178,
  },
  signUpRequirementIcons: {
    width: 254,
    gap: Gap.gap_5,
    zIndex: 1,
  },
  passwordShouldInclude2: {
    width: 235,
  },
  requirementIcons2: {
    width: 252,
    gap: Gap.gap_5,
    zIndex: 1,
  },
  passwordShouldInclude3: {
    width: 233,
  },
  requirementIcons3: {
    gap: Gap.gap_5,
    width: Width.width_311,
    zIndex: 1,
  },
  passwordShouldInclude4: {
    width: 292,
  },
  accountStatus: {
    width: 319,
    paddingLeft: Padding.padding_16,
  },
  signUpFrameParent: {
    width: 303,
    gap: Gap.gap_8,
    zIndex: 1,
  },
  wrapper: {
    width: 16,
    height: 21,
    justifyContent: "center",
    alignItems: "center",
    transform: "scale(NaN)",
  },
  dontHaveAnContainer: {
    width: 279,
    display: "flex",
    alignItems: "center",
    lineHeight: LineHeight.lh_26,
    textAlign: "left",
  },
  signUpDontHaveAnContainer: {
    width: "100%",
  },
  youAgreeTo: {
    color: Color.oldColorPrimaryColors2,
    fontFamily: FontFamily.interRegular,
  },
  privacyPolicy: {
    textDecorationLine: "underline",
    color: Color.colorRoyalblue,
  },
  instanceWrapper: {
    height: 65,
    paddingBottom: 9,
    width: Width.width_327,
    paddingLeft: Padding.padding_16,
    flexDirection: "row",
  },
  socialAuth: {
    height: 92,
    width: Width.width_327,
    paddingLeft: Padding.padding_16,
    flexDirection: "row",
  },
  authDividersParent: {
    height: 92,
    gap: Gap.gap_16,
    width: Width.width_311,
  },
  authDividers: {
    gap: 18,
    height: Height.height_20,
    width: Width.width_311,
    alignItems: "center",
    flexDirection: "row",
  },
  authDividersChild: {
    maxHeight: "100%",
    color: Color.colorGainsboro,
    width: 128,
  },
  or: {
    width: 21,
    lineHeight: LineHeight.lh_20,
    textTransform: "uppercase",
    height: Height.height_20,
    color: Color.oldColorSecondaryColor3,
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
  },
  socialButtons: {
    justifyContent: "center",
    paddingHorizontal: Padding.padding_16,
    paddingVertical: Padding.padding_18,
    alignItems: "center",
  },
  iconParent: {
    gap: Gap.gap_5,
  },
  icon: {
    width: 20,
    color: Color.colorOrange,
    height: Height.height_20,
  },
  continueWithGoogleWrapper: {
    height: 18,
    paddingTop: Padding.padding_2,
    width: 128,
    zIndex: null,
  },
  continueWithGoogle: {
    width: 131,
    color: Color.neutral100,
    lineHeight: LineHeight.lh_16,
    height: Height.height_16,
    textAlign: "center",
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
    textTransform: "capitalize",
  },
});

export default SignUp;
