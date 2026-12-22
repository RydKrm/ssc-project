import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, AlertTriangle, Info, Lightbulb } from "lucide-react";
import { StepStory } from "@/components/animations/StepStory";
import { ScrollReading } from "@/components/blog/ScrollReading";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { MathBlock } from "@/components/mdx/MathBlock";
import {
  AccelerationLab,
  AtomicOrbitalLab,
  BohrAtom3DLab,
  BusBrakingCowLab,
  CollisionLab,
  D3KatexGraphLab,
  DiffusionLab,
  EnergyConservationLab,
  EnergyConservationProofLab,
  EnergyConverterLab,
  NuclearFissionMassEnergyLab,
  PowerEfficiencyLab,
  PressureAreaLab,
  DensityFloatSinkLab,
  BuoyancyBattleLab,
  BuoyancyStepLab,
  NailHammerPressureLab,
  PascalHydraulicPressLab,
  PascalStepLab,
  TorricelliBarometerLab,
  ElasticityHookesLawLab,
  IntermolecularElasticityLab,
  ElasticLimitBreakLab,
  ElasticVsPlasticLab,
  RiyadRubberBandLab,
  StressStrainLab,
  StatesOfMatterLab,
  IceToSteamHeatingLab,
  PlasmaIonizationLab,
  HeatKineticTransferLab,
  TemperatureVsHeatLab,
  TemperatureScalesLab,
  ThermalExpansionLab,
  LiquidExpansionLab,
  GasExpansionLab,
  SpecificHeatLab,
  PressureMeltingBoilingLab,
  WaveFormationLab,
  PondWaveLab,
  TenParticleWaveLab,
  WaveQuantitiesLab,
  WaveQuantityMiniLab,
  SoundWaveCharacteristicsLab,
  SoundPropertyMiniLab,
  SoundSpeedMediumLab,
  EchoDistanceLab,
  AudibleRangeLab,
  MusicalInstrumentsWaveLab,
  HarmonyEnsembleLab,
  WhatIsLightLab,
  PhotonScrollStory,
  LightSpectrumScrollStory,
  LightReflectionLab,
  PhotonReflectionScrollStory,
  PhotonAbsorptionScrollStory,
  RegularVsDiffusedScrollStory,
  RegularVsDiffusedLab,
  MirrorImageFormationLab,
  MirrorMakingScrollStory,
  ImageFormationScrollStory,
  ImageNatureScrollStory,
  LateralInversionScrollStory,
  LawsOfReflectionLab,
  LawsOfReflectionScrollStory,
  ReflectionLawsMiniLab,
  SphericalMirrorLab,
  SphericalMirrorMakingScrollStory,
  SphericalMirrorTermsScrollStory,
  ConvexMirrorImageLab,
  ConvexMirrorRaysScrollStory,
  ConvexMirrorImageScrollStory,
  ConcaveMirrorImageLab,
  ConcaveMirrorRaysScrollStory,
  ConcaveMirrorCasesScrollStory,
  ConcaveMirrorUsesScrollStory,
  MirrorUsesLab,
  PlaneMirrorUsesScrollStory,
  ConvexMirrorUsesScrollStory,
  MountainTurnScrollStory,
  PhotonMediumSpeedScrollStory,
  RefractionBasicsScrollStory,
  LawsOfRefractionScrollStory,
  RelativeRefractiveIndexScrollStory,
  TotalInternalReflectionScrollStory,
  RainbowScrollStory,
  MirageScrollStory,
  OpticalFiberScrollStory,
  PeriscopeBinocularScrollStory,
  PrismScrollStory,
  LensMakingScrollStory,
  LensTermsScrollStory,
  ConvexLensScrollStory,
  ConcaveLensScrollStory,
  ConvexLensRaysScrollStory,
  ConvexLensCasesScrollStory,
  LensImageTermsScrollStory,
  ConcaveLensRaysScrollStory,
  ConcaveLensCasesScrollStory,
  WhatIsChargeScrollStory,
  FrictionStaticElectricityScrollStory,
  ElectricInductionScrollStory,
  ElectroscopeScrollStory,
  CoulombsLawScrollStory,
  ElectricFieldScrollStory,
  ElectricPotentialScrollStory,
  FallingBodiesAnimation,
  FirstEquationAnimation,
  FrictionOriginLab,
  FrictionTypesLab,
  FundamentalForcesLab,
  GalileoLawAnimation,
  GravitationalForceLab,
  GsapTimelineLab,
  GunRecoilLab,
  InteractiveCollisionLab,
  JaflongMicrobusLab,
  JsxGraphGeometryLab,
  KineticEnergyLab,
  MomentumLab,
  MotionGraphsLab,
  NewtonsThreeLawsLab,
  PotentialEnergyLab,
  Projectile3DLab,
  ProjectileMotionLab,
  RiyadBikeAnimation,
  RiyadCuriousCollisionLab,
  RiyadFootballForceLab,
  RiyadMotionAnimation,
  SecondEquationAnimation,
  SpringPotentialLab,
  SunEnergyMap,
  ThirdEquationAnimation,
  ThreeSceneLab,
  VerticalThrowEnergyLab,
  WaveInterferenceLab,
  WorkPhysicsLab,
} from "@/components/simulations/DynamicSimulations";
import { cn } from "@/lib/utils";

interface CalloutProps {
  type?: "note" | "tip" | "warning" | "important" | "caution" | "info";
  title?: string;
  children: React.ReactNode;
}

function Callout({ type = "note", title, children }: CalloutProps) {
  const calloutStyles = {
    note: {
      border: "border-blue-500/30 bg-blue-500/5",
      icon: <Info className="h-4 w-4 text-blue-500" aria-hidden="true" />,
      defaultTitle: "বিজ্ঞান নোট",
    },
    info: {
      border: "border-blue-500/30 bg-blue-500/5",
      icon: <Info className="h-4 w-4 text-blue-500" aria-hidden="true" />,
      defaultTitle: "তথ্য",
    },
    tip: {
      border: "border-emerald-500/30 bg-emerald-500/5",
      icon: <Lightbulb className="h-4 w-4 text-emerald-500" aria-hidden="true" />,
      defaultTitle: "মূল অন্তর্দৃষ্টি",
    },
    warning: {
      border: "border-amber-500/30 bg-amber-500/5",
      icon: (
        <AlertTriangle className="h-4 w-4 text-amber-500" aria-hidden="true" />
      ),
      defaultTitle: "পরীক্ষার সতর্কতা",
    },
    important: {
      border: "border-purple-500/30 bg-purple-500/5",
      icon: (
        <AlertCircle className="h-4 w-4 text-purple-500" aria-hidden="true" />
      ),
      defaultTitle: "গুরুত্বপূর্ণ",
    },
    caution: {
      border: "border-red-500/30 bg-red-500/5",
      icon: (
        <AlertTriangle className="h-4 w-4 text-red-500" aria-hidden="true" />
      ),
      defaultTitle: "সাবধানতা",
    },
  };

  const styles =
    calloutStyles[type as keyof typeof calloutStyles] ?? calloutStyles.note;

  return (
    <aside
      className={cn(
        "my-6 rounded-xl border px-4 py-3.5 text-sm leading-relaxed",
        styles.border
      )}
    >
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-foreground">
        {styles.icon}
        <span>{title ?? styles.defaultTitle}</span>
      </div>
      <div className="text-muted [&>p]:my-1">{children}</div>
    </aside>
  );
}

export const mdxComponents: MDXComponents = {
  a: ({ href = "", children, ...props }) => {
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  },
  pre: ({ children, ...props }) => <CodeBlock {...props}>{children}</CodeBlock>,
  img: ({ src = "", alt = "", width, height }) => {
    const w = typeof width === "number" ? width : 960;
    const h = typeof height === "number" ? height : 540;
    return (
      <span className="my-6 block overflow-hidden rounded-xl border border-border bg-surface">
        <Image
          src={String(src)}
          alt={alt}
          width={w}
          height={h}
          className="h-auto w-full object-cover"
        />
      </span>
    );
  },
  Callout,
  MathBlock,
  CodeBlock,
  ScrollReading,
  StepStory,
  ProjectileMotionLab,
  Projectile3DLab,
  WaveInterferenceLab,
  AtomicOrbitalLab,
  BohrAtom3DLab,
  AccelerationLab,
  FirstEquationAnimation,
  SecondEquationAnimation,
  ThirdEquationAnimation,
  RiyadBikeAnimation,
  RiyadMotionAnimation,
  DiffusionLab,
  FallingBodiesAnimation,
  GalileoLawAnimation,
  MotionGraphsLab,
  JaflongMicrobusLab,
  BusBrakingCowLab,
  RiyadFootballForceLab,
  MomentumLab,
  CollisionLab,
  RiyadCuriousCollisionLab,
  InteractiveCollisionLab,
  GunRecoilLab,
  NewtonsThreeLawsLab,
  GravitationalForceLab,
  FrictionTypesLab,
  FrictionOriginLab,
  FundamentalForcesLab,
  WorkPhysicsLab,
  EnergyConservationLab,
  SunEnergyMap,
  KineticEnergyLab,
  PotentialEnergyLab,
  SpringPotentialLab,
  VerticalThrowEnergyLab,
  EnergyConverterLab,
  EnergyConservationProofLab,
  NuclearFissionMassEnergyLab,
  PowerEfficiencyLab,
  PressureAreaLab,
  DensityFloatSinkLab,
  BuoyancyBattleLab,
  BuoyancyStepLab,
  NailHammerPressureLab,
  PascalHydraulicPressLab,
  PascalStepLab,
  TorricelliBarometerLab,
  ElasticityHookesLawLab,
  IntermolecularElasticityLab,
  ElasticLimitBreakLab,
  ElasticVsPlasticLab,
  RiyadRubberBandLab,
  StressStrainLab,
  StatesOfMatterLab,
  IceToSteamHeatingLab,
  PlasmaIonizationLab,
  HeatKineticTransferLab,
  TemperatureVsHeatLab,
  TemperatureScalesLab,
  ThermalExpansionLab,
  LiquidExpansionLab,
  GasExpansionLab,
  SpecificHeatLab,
  PressureMeltingBoilingLab,
  WaveFormationLab,
  PondWaveLab,
  TenParticleWaveLab,
  WaveQuantitiesLab,
  WaveQuantityMiniLab,
  SoundWaveCharacteristicsLab,
  SoundPropertyMiniLab,
  SoundSpeedMediumLab,
  EchoDistanceLab,
  AudibleRangeLab,
  MusicalInstrumentsWaveLab,
  HarmonyEnsembleLab,
  WhatIsLightLab,
  PhotonScrollStory,
  LightSpectrumScrollStory,
  LightReflectionLab,
  PhotonReflectionScrollStory,
  PhotonAbsorptionScrollStory,
  RegularVsDiffusedScrollStory,
  RegularVsDiffusedLab,
  MirrorImageFormationLab,
  MirrorMakingScrollStory,
  ImageFormationScrollStory,
  ImageNatureScrollStory,
  LateralInversionScrollStory,
  LawsOfReflectionLab,
  LawsOfReflectionScrollStory,
  ReflectionLawsMiniLab,
  SphericalMirrorLab,
  SphericalMirrorMakingScrollStory,
  SphericalMirrorTermsScrollStory,
  ConvexMirrorImageLab,
  ConvexMirrorRaysScrollStory,
  ConvexMirrorImageScrollStory,
  ConcaveMirrorImageLab,
  ConcaveMirrorRaysScrollStory,
  ConcaveMirrorCasesScrollStory,
  ConcaveMirrorUsesScrollStory,
  MirrorUsesLab,
  PlaneMirrorUsesScrollStory,
  ConvexMirrorUsesScrollStory,
  MountainTurnScrollStory,
  PhotonMediumSpeedScrollStory,
  RefractionBasicsScrollStory,
  LawsOfRefractionScrollStory,
  RelativeRefractiveIndexScrollStory,
  TotalInternalReflectionScrollStory,
  RainbowScrollStory,
  MirageScrollStory,
  OpticalFiberScrollStory,
  PeriscopeBinocularScrollStory,
  PrismScrollStory,
  LensMakingScrollStory,
  LensTermsScrollStory,
  ConvexLensScrollStory,
  ConcaveLensScrollStory,
  ConvexLensRaysScrollStory,
  ConvexLensCasesScrollStory,
  LensImageTermsScrollStory,
  ConcaveLensRaysScrollStory,
  ConcaveLensCasesScrollStory,
  WhatIsChargeScrollStory,
  FrictionStaticElectricityScrollStory,
  ElectricInductionScrollStory,
  ElectroscopeScrollStory,
  CoulombsLawScrollStory,
  ElectricFieldScrollStory,
  ElectricPotentialScrollStory,
  GsapTimelineLab,
  ThreeSceneLab,
  JsxGraphGeometryLab,
  D3KatexGraphLab,
};
