"use client";

import dynamic from "next/dynamic";

function LabSkeleton({ label }: { label: string }) {
  return (
    <div className="my-8 flex h-64 items-center justify-center rounded-2xl border border-border bg-surface-muted/40 text-xs text-muted">
      {label} লোড হচ্ছে...
    </div>
  );
}

export const ProjectileMotionLab = dynamic(
  () =>
    import("@/components/simulations/science/ProjectileMotionLab").then(
      (mod) => mod.ProjectileMotionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রাসের গতি সিমুলেটর" />,
  }
);

export const Projectile3DLab = dynamic(
  () =>
    import("@/components/simulations/science/Projectile3DLab").then(
      (mod) => mod.Projectile3DLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="৩ডি প্রাস গতি সিন" />,
  }
);

export const WaveInterferenceLab = dynamic(
  () =>
    import("@/components/simulations/science/WaveInterferenceLab").then(
      (mod) => mod.WaveInterferenceLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তরঙ্গ ও উপরিপাতন ল্যাব" />,
  }
);

export const AtomicOrbitalLab = dynamic(
  () =>
    import("@/components/simulations/science/AtomicOrbitalLab").then(
      (mod) => mod.AtomicOrbitalLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বোর পরমাণু মডেল ল্যাব" />,
  }
);

export const BohrAtom3DLab = dynamic(
  () =>
    import("@/components/simulations/science/BohrAtom3DLab").then(
      (mod) => mod.BohrAtom3DLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="৩ডি বোর পরমাণু সিন" />,
  }
);

export const AccelerationLab = dynamic(
  () =>
    import("@/components/simulations/science/AccelerationLab").then(
      (mod) => mod.AccelerationLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ত্বরণ ও গতি গ্রাফ ল্যাব" />,
  }
);

export const RiyadBikeAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RiyadBikeAnimation").then(
      (mod) => mod.RiyadBikeAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রিয়াদের বাইক অ্যানিমেশন" />,
  }
);

export const RiyadMotionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RiyadMotionAnimation").then(
      (mod) => mod.RiyadMotionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গতির প্রকারভেদ অ্যানিমেশন" />,
  }
);

export const FirstEquationAnimation = dynamic(
  () =>
    import("@/components/simulations/science/FirstEquationAnimation").then(
      (mod) => mod.FirstEquationAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="v = u + at অ্যানিমেশন" />,
  }
);

export const SecondEquationAnimation = dynamic(
  () =>
    import("@/components/simulations/science/SecondEquationAnimation").then(
      (mod) => mod.SecondEquationAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="s = ut + ½at² অ্যানিমেশন" />,
  }
);

export const ThirdEquationAnimation = dynamic(
  () =>
    import("@/components/simulations/science/ThirdEquationAnimation").then(
      (mod) => mod.ThirdEquationAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="v² = u² + 2as অ্যানিমেশন" />,
  }
);

export const FallingBodiesAnimation = dynamic(
  () =>
    import("@/components/simulations/science/FallingBodiesAnimation").then(
      (mod) => mod.FallingBodiesAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পড়ন্ত বস্তুর সূত্র অ্যানিমেশন" />,
  }
);

export const GalileoLawAnimation = dynamic(
  () =>
    import("@/components/simulations/science/GalileoLawAnimation").then(
      (mod) => mod.GalileoLawAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গ্যালিলিওর সূত্র অ্যানিমেশন" />,
  }
);

export const MotionGraphsLab = dynamic(
  () =>
    import("@/components/simulations/science/MotionGraphsLab").then(
      (mod) => mod.MotionGraphsLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গতির লেখচিত্র ল্যাব" />,
  }
);

export const JaflongMicrobusLab = dynamic(
  () =>
    import("@/components/simulations/science/JaflongMicrobusLab").then(
      (mod) => mod.JaflongMicrobusLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জাফলং মাইক্রোবাস গ্রাফ ল্যাব" />,
  }
);

export const BusBrakingCowLab = dynamic(
  () =>
    import("@/components/simulations/science/BusBrakingCowLab").then(
      (mod) => mod.BusBrakingCowLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বাস ব্রেকিং ও দূরত্ব সিমুলেশন" />,
  }
);

export const RiyadFootballForceLab = dynamic(
  () =>
    import("@/components/simulations/science/RiyadFootballForceLab").then(
      (mod) => mod.RiyadFootballForceLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রিয়াদের ফুটবল ও বল অ্যানিমেশন" />,
  }
);

export const MomentumLab = dynamic(
  () =>
    import("@/components/simulations/science/MomentumLab").then(
      (mod) => mod.MomentumLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ভরবেগ (p = mv) অ্যানিমেশন" />,
  }
);

export const CollisionLab = dynamic(
  () =>
    import("@/components/simulations/science/CollisionLab").then(
      (mod) => mod.CollisionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সংঘর্ষ ও সংরক্ষণশীলতা ল্যাব" />,
  }
);

export const RiyadCuriousCollisionLab = dynamic(
  () =>
    import("@/components/simulations/science/RiyadCuriousCollisionLab").then(
      (mod) => mod.RiyadCuriousCollisionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রিয়াদের মসৃণ তলের সংঘর্ষ ল্যাব" />,
  }
);

export const InteractiveCollisionLab = dynamic(
  () =>
    import("@/components/simulations/science/InteractiveCollisionLab").then(
      (mod) => mod.InteractiveCollisionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইন্টারঅ্যাক্টিভ সংঘর্ষ ও নিত্যতা ল্যাব" />,
  }
);

export const GunRecoilLab = dynamic(
  () =>
    import("@/components/simulations/science/GunRecoilLab").then(
      (mod) => mod.GunRecoilLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বন্দুকের পশ্চাৎ বেগ অ্যানিমেশন" />,
  }
);

export const NewtonsThreeLawsLab = dynamic(
  () =>
    import("@/components/simulations/science/NewtonsThreeLawsLab").then(
      (mod) => mod.NewtonsThreeLawsLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নিউটনের গতির ৩টি সূত্র অ্যানিমেশন" />,
  }
);

export const GravitationalForceLab = dynamic(
  () =>
    import("@/components/simulations/science/GravitationalForceLab").then(
      (mod) => mod.GravitationalForceLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="মহাকর্ষ বল সিমুলেশন" />,
  }
);

export const FrictionTypesLab = dynamic(
  () =>
    import("@/components/simulations/science/FrictionTypesLab").then(
      (mod) => mod.FrictionTypesLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ঘর্ষণ বল ও প্রকারভেদ অ্যানিমেশন" />,
  }
);

export const FrictionOriginLab = dynamic(
  () =>
    import("@/components/simulations/science/FrictionOriginLab").then(
      (mod) => mod.FrictionOriginLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ঘর্ষণ বলের উৎপত্তি জুম অ্যানিমেশন" />,
  }
);

export const FundamentalForcesLab = dynamic(
  () =>
    import("@/components/simulations/science/FundamentalForcesLab").then(
      (mod) => mod.FundamentalForcesLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="মৌলিক বলসমূহের অ্যানিমেশন" />,
  }
);

export const WorkPhysicsLab = dynamic(
  () =>
    import("@/components/simulations/science/WorkPhysicsLab").then(
      (mod) => mod.WorkPhysicsLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="কাজ (W = F·s·cosθ) সিমুলেশন" />,
  }
);

export const EnergyConservationLab = dynamic(
  () =>
    import("@/components/simulations/science/EnergyConservationLab").then(
      (mod) => mod.EnergyConservationLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শক্তির রূপান্তর ও সংরক্ষণশীলতা ল্যাব" />,
  }
);

export const SunEnergyMap = dynamic(
  () =>
    import("@/components/simulations/science/SunEnergyMap").then(
      (mod) => mod.SunEnergyMap
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সূর্য ও শক্তির উৎসের ম্যাপিং গ্রাফ" />,
  }
);

export const KineticEnergyLab = dynamic(
  () =>
    import("@/components/simulations/science/KineticEnergyLab").then(
      (mod) => mod.KineticEnergyLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গতিশক্তি (Eₖ = ½mv²) ল্যাব" />,
  }
);

export const PotentialEnergyLab = dynamic(
  () =>
    import("@/components/simulations/science/PotentialEnergyLab").then(
      (mod) => mod.PotentialEnergyLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বিভব শক্তি (Eₚ = mgh) ল্যাব" />,
  }
);

export const SpringPotentialLab = dynamic(
  () =>
    import("@/components/simulations/science/SpringPotentialLab").then(
      (mod) => mod.SpringPotentialLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="স্প্রিংয়ের বিভব শক্তি ল্যাব" />,
  }
);

export const VerticalThrowEnergyLab = dynamic(
  () =>
    import("@/components/simulations/science/VerticalThrowEnergyLab").then(
      (mod) => mod.VerticalThrowEnergyLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উপরে নিক্ষিপ্ত বস্তুর শক্তি রূপান্তর" />,
  }
);

export const EnergyConverterLab = dynamic(
  () =>
    import("@/components/simulations/science/EnergyConverterLab").then(
      (mod) => mod.EnergyConverterLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শক্তির রূপান্তর ল্যাব" />,
  }
);

export const EnergyConservationProofLab = dynamic(
  () =>
    import("@/components/simulations/science/EnergyConservationProofLab").then(
      (mod) => mod.EnergyConservationProofLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শক্তির নিত্যতা প্রমাণ ল্যাব" />,
  }
);

export const NuclearFissionMassEnergyLab = dynamic(
  () =>
    import("@/components/simulations/science/NuclearFissionMassEnergyLab").then(
      (mod) => mod.NuclearFissionMassEnergyLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="E = mc² ও ইউরেনিয়াম-২৩৫ ফিশন ল্যাব" />,
  }
);

export const PowerEfficiencyLab = dynamic(
  () =>
    import("@/components/simulations/science/PowerEfficiencyLab").then(
      (mod) => mod.PowerEfficiencyLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ক্ষমতা ও কর্মদক্ষতা ল্যাব" />,
  }
);

export const PressureAreaLab = dynamic(
  () =>
    import("@/components/simulations/science/PressureAreaLab").then(
      (mod) => mod.PressureAreaLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="চাপ ও ক্ষেত্রফল ল্যাব" />,
  }
);

export const DensityFloatSinkLab = dynamic(
  () =>
    import("@/components/simulations/science/DensityFloatSinkLab").then(
      (mod) => mod.DensityFloatSinkLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ঘনত্ব ও ভাসা-ডোবা ল্যাব" />,
  }
);

export const BuoyancyBattleLab = dynamic(
  () =>
    import("@/components/simulations/science/BuoyancyBattleLab").then(
      (mod) => mod.BuoyancyBattleLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ওজন বনাম প্লবতা ল্যাব" />,
  }
);

export const BuoyancyStepLab = dynamic(
  () =>
    import("@/components/simulations/science/BuoyancyStepLab").then(
      (mod) => mod.BuoyancyStepLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্লবতা ও আয়তন দখল ল্যাব" />,
  }
);

export const NailHammerPressureLab = dynamic(
  () =>
    import("@/components/simulations/science/NailHammerPressureLab").then(
      (mod) => mod.NailHammerPressureLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পেরেক ও হাতুড়ির চাপ ল্যাব" />,
  }
);

export const PascalHydraulicPressLab = dynamic(
  () =>
    import("@/components/simulations/science/PascalHydraulicPressLab").then(
      (mod) => mod.PascalHydraulicPressLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্যাসকেলের সূত্র ও হাইড্রোলিক প্রেস ল্যাব" />,
  }
);

export const PascalStepLab = dynamic(
  () =>
    import("@/components/simulations/science/PascalStepLab").then(
      (mod) => mod.PascalStepLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্যাসকেলের ধাপসমূহ ল্যাব" />,
  }
);

export const TorricelliBarometerLab = dynamic(
  () =>
    import("@/components/simulations/science/TorricelliBarometerLab").then(
      (mod) => mod.TorricelliBarometerLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="টরিসেলির ব্যারোমিটার ল্যাব" />,
  }
);

export const ElasticityHookesLawLab = dynamic(
  () =>
    import("@/components/simulations/science/ElasticityHookesLawLab").then(
      (mod) => mod.ElasticityHookesLawLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="স্থিতিস্থাপকতা ও হুকের সূত্র ল্যাব" />,
  }
);

export const IntermolecularElasticityLab = dynamic(
  () =>
    import("@/components/simulations/science/IntermolecularElasticityLab").then(
      (mod) => mod.IntermolecularElasticityLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আন্তঃআণবিক বল ও স্থিতিস্থাপকতা ল্যাব" />,
  }
);

export const ElasticLimitBreakLab = dynamic(
  () =>
    import("@/components/simulations/science/ElasticLimitBreakLab").then(
      (mod) => mod.ElasticLimitBreakLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="স্থিতিস্থাপক সীমা ও বিকৃতি ল্যাব" />,
  }
);

export const ElasticVsPlasticLab = dynamic(
  () =>
    import("@/components/simulations/science/ElasticVsPlasticLab").then(
      (mod) => mod.ElasticVsPlasticLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="স্থিতিস্থাপক বনাম প্লাস্টিক বস্তু ল্যাব" />,
  }
);

export const RiyadRubberBandLab = dynamic(
  () =>
    import("@/components/simulations/science/RiyadRubberBandLab").then(
      (mod) => mod.RiyadRubberBandLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রিয়াদের রাবার ব্যান্ড পরীক্ষা" />,
  }
);

export const StressStrainLab = dynamic(
  () =>
    import("@/components/simulations/science/StressStrainLab").then(
      (mod) => mod.StressStrainLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পীড়ন ও বিকৃতি ল্যাব" />,
  }
);

export const StatesOfMatterLab = dynamic(
  () =>
    import("@/components/simulations/science/StatesOfMatterLab").then(
      (mod) => mod.StatesOfMatterLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পদার্থের তিন অবস্থা ল্যাব" />,
  }
);

export const IceToSteamHeatingLab = dynamic(
  () =>
    import("@/components/simulations/science/IceToSteamHeatingLab").then(
      (mod) => mod.IceToSteamHeatingLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বরফ থেকে পানি ও বাষ্প ল্যাব" />,
  }
);

export const PlasmaIonizationLab = dynamic(
  () =>
    import("@/components/simulations/science/PlasmaIonizationLab").then(
      (mod) => mod.PlasmaIonizationLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্লাজমা ও আয়নীকরণ ল্যাব" />,
  }
);

export const HeatKineticTransferLab = dynamic(
  () =>
    import("@/components/simulations/science/HeatKineticTransferLab").then(
      (mod) => mod.HeatKineticTransferLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপ ও গতিশক্তি ল্যাব" />,
  }
);

export const TemperatureVsHeatLab = dynamic(
  () =>
    import("@/components/simulations/science/TemperatureVsHeatLab").then(
      (mod) => mod.TemperatureVsHeatLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপ ও তাপমাত্রা ল্যাব" />,
  }
);

export const TemperatureScalesLab = dynamic(
  () =>
    import("@/components/simulations/science/TemperatureScalesLab").then(
      (mod) => mod.TemperatureScalesLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপমাত্রার তিনটি স্কেল ল্যাব" />,
  }
);

export const ThermalExpansionLab = dynamic(
  () =>
    import("@/components/simulations/science/ThermalExpansionLab").then(
      (mod) => mod.ThermalExpansionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="কঠিন পদার্থের প্রসারণ ল্যাব" />,
  }
);

export const LiquidExpansionLab = dynamic(
  () =>
    import("@/components/simulations/science/LiquidExpansionLab").then(
      (mod) => mod.LiquidExpansionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তরলের প্রকৃত ও আপাত প্রসারণ ল্যাব" />,
  }
);

export const GasExpansionLab = dynamic(
  () =>
    import("@/components/simulations/science/GasExpansionLab").then(
      (mod) => mod.GasExpansionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="স্থির চাপে গ্যাসের প্রসারণ ল্যাব" />,
  }
);

export const SpecificHeatLab = dynamic(
  () =>
    import("@/components/simulations/science/SpecificHeatLab").then(
      (mod) => mod.SpecificHeatLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আপেক্ষিক তাপ ও তাপ ধারণক্ষমতা ল্যাব" />,
  }
);

export const PressureMeltingBoilingLab = dynamic(
  () =>
    import("@/components/simulations/science/PressureMeltingBoilingLab").then(
      (mod) => mod.PressureMeltingBoilingLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গলনাঙ্ক ও স্ফুটনাঙ্কে চাপের প্রভাব ল্যাব" />,
  }
);

export const WaveFormationLab = dynamic(
  () =>
    import("@/components/simulations/science/WaveFormationLab").then(
      (mod) => mod.WaveFormationLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তরঙ্গ সৃষ্টি ও সঞ্চালন ল্যাব" />,
  }
);

export const PondWaveLab = dynamic(
  () =>
    import("@/components/simulations/science/PondWaveLab").then(
      (mod) => mod.PondWaveLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পুকুর, পানির অণু ও কাগজের নৌকা ল্যাব" />,
  }
);

export const TenParticleWaveLab = dynamic(
  () =>
    import("@/components/simulations/science/TenParticleWaveLab").then(
      (mod) => mod.TenParticleWaveLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="১০টি অণুতে শক্তি স্থানান্তর ল্যাব" />,
  }
);

export const WaveQuantitiesLab = dynamic(
  () =>
    import("@/components/simulations/science/WaveQuantitiesLab").then(
      (mod) => mod.WaveQuantitiesLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তরঙ্গ-সংশ্লিষ্ট রাশি ল্যাব" />,
  }
);

export const WaveQuantityMiniLab = dynamic(
  () =>
    import("@/components/simulations/science/WaveQuantityMiniLab").then(
      (mod) => mod.WaveQuantityMiniLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তরঙ্গ রাশি ভিজ্যুয়ালাইজার" />,
  }
);

export const SoundWaveCharacteristicsLab = dynamic(
  () =>
    import("@/components/simulations/science/SoundWaveCharacteristicsLab").then(
      (mod) => mod.SoundWaveCharacteristicsLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শব্দ তরঙ্গ ও মানবকণ্ঠ ল্যাব" />,
  }
);

export const SoundPropertyMiniLab = dynamic(
  () =>
    import("@/components/simulations/science/SoundPropertyMiniLab").then(
      (mod) => mod.SoundPropertyMiniLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শব্দের গুণাগুণ ল্যাব" />,
  }
);

export const SoundSpeedMediumLab = dynamic(
  () =>
    import("@/components/simulations/science/SoundSpeedMediumLab").then(
      (mod) => mod.SoundSpeedMediumLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শব্দের বেগ, তাপমাত্রা ও ঘনত্ব ল্যাব" />,
  }
);

export const EchoDistanceLab = dynamic(
  () =>
    import("@/components/simulations/science/EchoDistanceLab").then(
      (mod) => mod.EchoDistanceLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতিধ্বনি ও ন্যূনতম দূরত্ব ল্যাব" />,
  }
);

export const AudibleRangeLab = dynamic(
  () =>
    import("@/components/simulations/science/AudibleRangeLab").then(
      (mod) => mod.AudibleRangeLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শ্রাব্যতার পাল্লা ও আল্ট্রাসাউন্ড ল্যাব" />,
  }
);

export const MusicalInstrumentsWaveLab = dynamic(
  () =>
    import("@/components/simulations/science/MusicalInstrumentsWaveLab").then(
      (mod) => mod.MusicalInstrumentsWaveLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বাদ্যযন্ত্রের তরঙ্গ ও সুরযুক্ত শব্দ ল্যাব" />,
  }
);

export const HarmonyEnsembleLab = dynamic(
  () =>
    import("@/components/simulations/science/HarmonyEnsembleLab").then(
      (mod) => mod.HarmonyEnsembleLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বাদ্যযন্ত্রের ঐক্যতান ও সংগীত ল্যাব" />,
  }
);

export const WhatIsLightLab = dynamic(
  () =>
    import("@/components/simulations/science/WhatIsLightLab").then(
      (mod) => mod.WhatIsLightLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলো কী ও কীভাবে দেখি ল্যাব" />,
  }
);

export const LightReflectionLab = dynamic(
  () =>
    import("@/components/simulations/science/LightReflectionLab").then(
      (mod) => mod.LightReflectionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলোর প্রতিফলন ও শোষণ ল্যাব" />,
  }
);

export const RegularVsDiffusedLab = dynamic(
  () =>
    import("@/components/simulations/science/RegularVsDiffusedLab").then(
      (mod) => mod.RegularVsDiffusedLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নিয়মিত বনাম ব্যাপ্ত প্রতিফলন ল্যাব" />,
  }
);

export const MirrorImageFormationLab = dynamic(
  () =>
    import("@/components/simulations/science/MirrorImageFormationLab").then(
      (mod) => mod.MirrorImageFormationLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আয়না ও প্রতিবিম্ব গঠন ল্যাব" />,
  }
);

export const LawsOfReflectionLab = dynamic(
  () =>
    import("@/components/simulations/science/LawsOfReflectionLab").then(
      (mod) => mod.LawsOfReflectionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলোর প্রতিফলনের সূত্র ল্যাব" />,
  }
);

export const ReflectionLawsMiniLab = dynamic(
  () =>
    import("@/components/simulations/science/ReflectionLawsMiniLab").then(
      (mod) => mod.ReflectionLawsMiniLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতিফলনের সূত্র ভিজ্যুয়ালাইজার" />,
  }
);

export const SphericalMirrorLab = dynamic(
  () =>
    import("@/components/simulations/science/SphericalMirrorLab").then(
      (mod) => mod.SphericalMirrorLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গোলীয় দর্পণ ও রাশিমালা ল্যাব" />,
  }
);

export const ConvexMirrorImageLab = dynamic(
  () =>
    import("@/components/simulations/science/ConvexMirrorImageLab").then(
      (mod) => mod.ConvexMirrorImageLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উত্তল দর্পণে প্রতিবিম্ব ল্যাব" />,
  }
);

export const ConcaveMirrorImageLab = dynamic(
  () =>
    import("@/components/simulations/science/ConcaveMirrorImageLab").then(
      (mod) => mod.ConcaveMirrorImageLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অবতল দর্পণে প্রতিবিম্ব ল্যাব" />,
  }
);

export const MirrorUsesLab = dynamic(
  () =>
    import("@/components/simulations/science/MirrorUsesLab").then(
      (mod) => mod.MirrorUsesLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আয়নার ব্যবহার ও অদৃশ্য বাঁক ল্যাব" />,
  }
);

export const DiffusionLab = dynamic(
  () =>
    import("@/components/simulations/science/DiffusionLab").then(
      (mod) => mod.DiffusionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ব্যাপন ও গ্রাহামের সূত্র ল্যাব" />,
  }
);

export const GsapTimelineLab = dynamic(
  () =>
    import("@/components/simulations/engines/GsapTimelineLab").then(
      (mod) => mod.GsapTimelineLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="GSAP টাইমলাইন ল্যাব" />,
  }
);

export const ThreeSceneLab = dynamic(
  () =>
    import("@/components/simulations/engines/ThreeSceneLab").then(
      (mod) => mod.ThreeSceneLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="Three.js ৩ডি সিন" />,
  }
);

export const JsxGraphGeometryLab = dynamic(
  () =>
    import("@/components/simulations/engines/JsxGraphGeometryLab").then(
      (mod) => mod.JsxGraphGeometryLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="JSXGraph জ্যামিতি বোর্ড" />,
  }
);

export const D3KatexGraphLab = dynamic(
  () =>
    import("@/components/simulations/engines/D3KatexGraphLab").then(
      (mod) => mod.D3KatexGraphLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="D3.js + KaTeX গ্রাফ ল্যাব" />,
  }
);

export const PhotonScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/PhotonScrollStory").then(
      (mod) => mod.PhotonScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফোটন স্ক্রল স্টোরি অ্যানিমেশন" />,
  }
);

export const LightSpectrumScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/LightSpectrumScrollStory").then(
      (mod) => mod.LightSpectrumScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলোর বর্ণালি স্ক্রল স্টোরি অ্যানিমেশন" />,
  }
);

export const LawsOfReflectionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/LawsOfReflectionScrollStory"
    ).then((mod) => mod.LawsOfReflectionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতিফলনের সূত্র স্ক্রল ল্যাব" />,
  }
);

export const MirrorMakingScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/MirrorMakingScrollStory").then(
      (mod) => mod.MirrorMakingScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="কাচ থেকে আয়না তৈরি অ্যানিমেশন" />,
  }
);

export const ImageFormationScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ImageFormationScrollStory").then(
      (mod) => mod.ImageFormationScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতিবিম্ব গঠন স্ক্রল ল্যাব" />,
  }
);

export const LateralInversionScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/LateralInversionScrollStory").then(
      (mod) => mod.LateralInversionScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পার্শ্ব পরিবর্তন স্ক্রল ল্যাব" />,
  }
);

export const SphericalMirrorMakingScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/SphericalMirrorMakingScrollStory"
    ).then((mod) => mod.SphericalMirrorMakingScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গোলীয় দর্পণ তৈরি স্ক্রল ল্যাব" />,
  }
);

export const SphericalMirrorTermsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/SphericalMirrorTermsScrollStory"
    ).then((mod) => mod.SphericalMirrorTermsScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গোলীয় দর্পণের রাশিমালা স্ক্রল ল্যাব" />,
  }
);

export const ConvexMirrorRaysScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ConvexMirrorRaysScrollStory"
    ).then((mod) => mod.ConvexMirrorRaysScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উত্তল দর্পণের রশ্মি-নিয়ম স্ক্রল ল্যাব" />,
  }
);

export const ConvexMirrorImageScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ConvexMirrorImageScrollStory"
    ).then((mod) => mod.ConvexMirrorImageScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উত্তল দর্পণে প্রতিবিম্ব স্ক্রল ল্যাব" />,
  }
);

export const ImageNatureScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ImageNatureScrollStory").then(
      (mod) => mod.ImageNatureScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতিবিম্বের প্রকৃতি ও আকার স্ক্রল ল্যাব" />,
  }
);

export const ConcaveMirrorRaysScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ConcaveMirrorRaysScrollStory"
    ).then((mod) => mod.ConcaveMirrorRaysScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অবতল দর্পণের রশ্মি-নিয়ম স্ক্রল ল্যাব" />,
  }
);

export const ConcaveMirrorCasesScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ConcaveMirrorCasesScrollStory"
    ).then((mod) => mod.ConcaveMirrorCasesScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অবতল দর্পণের ৬টি অবস্থান স্ক্রল ল্যাব" />,
  }
);

export const ConcaveMirrorUsesScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ConcaveMirrorUsesScrollStory"
    ).then((mod) => mod.ConcaveMirrorUsesScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অবতল দর্পণের বাস্তব ব্যবহার স্ক্রল ল্যাব" />,
  }
);

export const PlaneMirrorUsesScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/PlaneMirrorUsesScrollStory"
    ).then((mod) => mod.PlaneMirrorUsesScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমতল আয়নার ব্যবহার স্ক্রল ল্যাব" />,
  }
);

export const ConvexMirrorUsesScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ConvexMirrorUsesScrollStory"
    ).then((mod) => mod.ConvexMirrorUsesScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উত্তল আয়নার ব্যবহার স্ক্রল ল্যাব" />,
  }
);

export const MountainTurnScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/MountainTurnScrollStory"
    ).then((mod) => mod.MountainTurnScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পাহাড়ি অদৃশ্য বাঁক স্ক্রল ল্যাব" />,
  }
);

export const PhotonReflectionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/PhotonReflectionScrollStory"
    ).then((mod) => mod.PhotonReflectionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফোটন প্রতিফলন ও শোষণ স্ক্রল ল্যাব" />,
  }
);

export const PhotonAbsorptionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/PhotonAbsorptionScrollStory"
    ).then((mod) => mod.PhotonAbsorptionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফোটন শোষণ স্ক্রল ল্যাব" />,
  }
);

export const RegularVsDiffusedScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/RegularVsDiffusedScrollStory"
    ).then((mod) => mod.RegularVsDiffusedScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নিয়মিত ও ব্যাপ্ত প্রতিফলন স্ক্রল ল্যাব" />,
  }
);

export const PhotonMediumSpeedScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/PhotonMediumSpeedScrollStory"
    ).then((mod) => mod.PhotonMediumSpeedScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বায়ু ও পানিতে আলোর ফেজ বেগ অ্যানিমেশন" />,
  }
);

export const RefractionBasicsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/RefractionBasicsScrollStory"
    ).then((mod) => mod.RefractionBasicsScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলোর প্রতিসরণ অ্যানিমেশন" />,
  }
);

export const LawsOfRefractionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/LawsOfRefractionScrollStory"
    ).then((mod) => mod.LawsOfRefractionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলোর প্রতিসরণের সূত্র স্ক্রল ল্যাব" />,
  }
);

export const RelativeRefractiveIndexScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/RelativeRefractiveIndexScrollStory"
    ).then((mod) => mod.RelativeRefractiveIndexScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আপেক্ষিক প্রতিসরাঙ্ক অ্যানিমেশন" />,
  }
);

export const TotalInternalReflectionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/TotalInternalReflectionScrollStory"
    ).then((mod) => mod.TotalInternalReflectionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পূর্ণ অভ্যন্তরীণ প্রতিফলন স্ক্রল ল্যাব" />,
  }
);

export const RainbowScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/RainbowScrollStory").then(
      (mod) => mod.RainbowScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রংধনু তৈরির স্ক্রল অ্যানিমেশন" />,
  }
);

export const MirageScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/MirageScrollStory").then(
      (mod) => mod.MirageScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="মরীচিকা তৈরির স্ক্রল অ্যানিমেশন" />,
  }
);

export const OpticalFiberScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/OpticalFiberScrollStory").then(
      (mod) => mod.OpticalFiberScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অপটিক্যাল ফাইবার স্ক্রল অ্যানিমেশন" />,
  }
);

export const PeriscopeBinocularScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriscopeBinocularScrollStory"
    ).then((mod) => mod.PeriscopeBinocularScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="পেরিস্কোপ ও বাইনোকুলার স্ক্রল অ্যানিমেশন" />
    ),
  }
);

export const PrismScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/PrismScrollStory").then(
      (mod) => mod.PrismScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রিজম ও বর্ণালি স্ক্রল অ্যানিমেশন" />,
  }
);

export const LensMakingScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/LensMakingScrollStory").then(
      (mod) => mod.LensMakingScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লেন্স তৈরির স্ক্রল অ্যানিমেশন" />,
  }
);

export const LensTermsScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/LensTermsScrollStory").then(
      (mod) => mod.LensTermsScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লেন্সের মূল রাশি স্ক্রল অ্যানিমেশন" />,
  }
);

export const ConvexLensScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ConvexLensScrollStory").then(
      (mod) => mod.ConvexLensScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উত্তল লেন্স স্ক্রল অ্যানিমেশন" />,
  }
);

export const ConcaveLensScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ConcaveLensScrollStory").then(
      (mod) => mod.ConcaveLensScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অবতল লেন্স স্ক্রল অ্যানিমেশন" />,
  }
);

export const ConvexLensRaysScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ConvexLensRaysScrollStory").then(
      (mod) => mod.ConvexLensRaysScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উত্তল লেন্সে রশ্মি-নিয়ম অ্যানিমেশন" />,
  }
);

export const ConvexLensCasesScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ConvexLensCasesScrollStory").then(
      (mod) => mod.ConvexLensCasesScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="উত্তল লেন্সে ৬ অবস্থানে প্রতিবিম্ব অ্যানিমেশন" />
    ),
  }
);

export const LensImageTermsScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/LensImageTermsScrollStory").then(
      (mod) => mod.LensImageTermsScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতিবিম্বের মূল ধারণা অ্যানিমেশন" />,
  }
);

export const ConcaveLensRaysScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ConcaveLensRaysScrollStory").then(
      (mod) => mod.ConcaveLensRaysScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অবতল লেন্সে রশ্মি-নিয়ম অ্যানিমেশন" />,
  }
);

export const ConcaveLensCasesScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ConcaveLensCasesScrollStory").then(
      (mod) => mod.ConcaveLensCasesScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="অবতল লেন্সে প্রতিবিম্ব গঠন অ্যানিমেশন" />
    ),
  }
);

export const WhatIsChargeScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/WhatIsChargeScrollStory").then(
      (mod) => mod.WhatIsChargeScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="চার্জ কী স্ক্রল অ্যানিমেশন" />,
  }
);

export const FrictionStaticElectricityScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/FrictionStaticElectricityScrollStory"
    ).then((mod) => mod.FrictionStaticElectricityScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="ঘর্ষণে স্থির বিদ্যুৎ স্ক্রল অ্যানিমেশন" />
    ),
  }
);

export const ElectricInductionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectricInductionScrollStory"
    ).then((mod) => mod.ElectricInductionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বৈদ্যুতিক আবেশ স্ক্রল অ্যানিমেশন" />,
  }
);

export const ElectroscopeScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ElectroscopeScrollStory").then(
      (mod) => mod.ElectroscopeScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="তড়িৎবীক্ষণ যন্ত্র স্ক্রল অ্যানিমেশন" />
    ),
  }
);

export const CoulombsLawScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CoulombsLawScrollStory").then(
      (mod) => mod.CoulombsLawScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="কুলম্বের সূত্র স্ক্রল ল্যাব" />,
  }
);

export const ElectricFieldScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ElectricFieldScrollStory").then(
      (mod) => mod.ElectricFieldScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তড়িৎ ক্ষেত্র ও বলরেখা অ্যানিমেশন" />,
  }
);

export const ElectricPotentialScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectricPotentialScrollStory"
    ).then((mod) => mod.ElectricPotentialScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তড়িৎ বিভব স্ক্রল অ্যানিমেশন" />,
  }
);

export const CapacitorNeedScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CapacitorNeedScrollStory").then(
      (mod) => mod.CapacitorNeedScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="ধারক আমাদের কেন লাগে স্ক্রল অ্যানিমেশন" />
    ),
  }
);

export const CapacitorStructureScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/CapacitorStructureScrollStory"
    ).then((mod) => mod.CapacitorStructureScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধারকের গঠন স্ক্রল অ্যানিমেশন" />,
  }
);

export const CapacitorChargeDischargeScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/CapacitorChargeDischargeScrollStory"
    ).then((mod) => mod.CapacitorChargeDischargeScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="ধারকের চার্জিং ও ডিসচার্জিং অ্যানিমেশন" />
    ),
  }
);

export const PhotocopierScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/PhotocopierScrollStory").then(
      (mod) => mod.PhotocopierScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফটোকপি মেশিন স্ক্রল অ্যানিমেশন" />,
  }
);

export const VanDeGraaffScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/VanDeGraaffScrollStory").then(
      (mod) => mod.VanDeGraaffScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="ভ্যান ডি গ্রাফ মেশিন স্ক্রল অ্যানিমেশন" />
    ),
  }
);

export const FuelTruckScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/FuelTruckScrollStory").then(
      (mod) => mod.FuelTruckScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="জ্বালানি ট্রাক ও স্থির বিদ্যুৎ বিপদ অ্যানিমেশন" />
    ),
  }
);

export const ElectronicsEsdScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ElectronicsEsdScrollStory").then(
      (mod) => mod.ElectronicsEsdScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="ইলেকট্রনিকস ও ESD সুরক্ষা অ্যানিমেশন" />
    ),
  }
);

export const LightningRodScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/LightningRodScrollStory").then(
      (mod) => mod.LightningRodScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="বজ্রপাত ও বজ্রনিরোধক অ্যানিমেশন" />
    ),
  }
);

export const ElectrostaticSprayScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ElectrostaticSprayScrollStory").then(
      (mod) => mod.ElectrostaticSprayScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="স্থির বৈদ্যুতিক রং স্প্রে অ্যানিমেশন" />
    ),
  }
);

export const ElectricCurrentFlowScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectricCurrentFlowScrollStory"
    ).then((mod) => mod.ElectricCurrentFlowScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="বিদ্যুৎ প্রবাহ কীভাবে হয় অ্যানিমেশন" />
    ),
  }
);

export const EmfVsPotentialScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/EmfVsPotentialScrollStory").then(
      (mod) => mod.EmfVsPotentialScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="তড়িৎ চালক শক্তি ও বিভব পার্থক্য অ্যানিমেশন" />
    ),
  }
);

export const CurrentDirectionScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CurrentDirectionScrollStory").then(
      (mod) => mod.CurrentDirectionScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="বিদ্যুৎ প্রবাহের দিক অ্যানিমেশন" />
    ),
  }
);

export const ResistanceAtomicScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ResistanceAtomicScrollStory").then(
      (mod) => mod.ResistanceAtomicScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="আণবিক গঠন থেকে রোধ অ্যানিমেশন" />
    ),
  }
);

export const ConductanceFlowScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ConductanceFlowScrollStory").then(
      (mod) => mod.ConductanceFlowScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="পরিবাহিতা ও বিদ্যুৎ প্রবাহ লাইভ ল্যাব" />
    ),
  }
);

export const OhmsLawScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/OhmsLawScrollStory").then(
      (mod) => mod.OhmsLawScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ওহমের সূত্র লাইভ ল্যাব" />,
  }
);

export const CircuitBasicsScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CircuitBasicsScrollStory").then(
      (mod) => mod.CircuitBasicsScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বৈদ্যুতিক বর্তনীর মূল ধারণা অ্যানিমেশন" />,
  }
);

export const SeriesCircuitScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/SeriesCircuitScrollStory").then(
      (mod) => mod.SeriesCircuitScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শ্রেণি বর্তনী লাইভ ল্যাব" />,
  }
);

export const ParallelCircuitScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/ParallelCircuitScrollStory").then(
      (mod) => mod.ParallelCircuitScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমান্তরাল বর্তনী লাইভ ল্যাব" />,
  }
);

export const CircuitAnalysisStepsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/CircuitAnalysisStepsScrollStory"
    ).then((mod) => mod.CircuitAnalysisStepsScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাপে ধাপে সার্কিট বিশ্লেষণ অ্যানিমেশন" />,
  }
);

export const VoltageCurrentDividerScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/VoltageCurrentDividerScrollStory"
    ).then((mod) => mod.VoltageCurrentDividerScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="ভোল্টেজ ও কারেন্ট ডিভাইডার লাইভ তুলনা" />
    ),
  }
);

export const PowerTransmissionLossScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/PowerTransmissionLossScrollStory"
    ).then((mod) => mod.PowerTransmissionLossScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="বিদ্যুৎ সরবরাহ ও সিস্টেম লস অ্যানিমেশন" />
    ),
  }
);

export const LoadSheddingScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/LoadSheddingScrollStory").then(
      (mod) => mod.LoadSheddingScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লোডশেডিং ও গ্রিড ভারসাম্য লাইভ ল্যাব" />,
  }
);

export const FuseBreakerAnimation = dynamic(
  () =>
    import("@/components/simulations/science/FuseBreakerAnimation").then(
      (mod) => mod.FuseBreakerAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফিউজ ও সার্কিট ব্রেকার অ্যানিমেশন" />,
  }
);

export const CorrectWiringAnimation = dynamic(
  () =>
    import("@/components/simulations/science/CorrectWiringAnimation").then(
      (mod) => mod.CorrectWiringAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সঠিক তার সংযোগ অ্যানিমেশন" />,
  }
);

export const EarthingSafetyAnimation = dynamic(
  () =>
    import("@/components/simulations/science/EarthingSafetyAnimation").then(
      (mod) => mod.EarthingSafetyAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গ্রাউন্ড ও আর্থিং সুরক্ষা অ্যানিমেশন" />,
  }
);

export const FuseBreakerScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/FuseBreakerScrollStory").then(
      (mod) => mod.FuseBreakerScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফিউজ ও সার্কিট ব্রেকার স্ক্রল অ্যানিমেশন" />,
  }
);

export const CorrectWiringScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CorrectWiringScrollStory").then(
      (mod) => mod.CorrectWiringScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সঠিক তার সংযোগ স্ক্রল অ্যানিমেশন" />,
  }
);

export const EarthingSafetyScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/EarthingSafetyScrollStory").then(
      (mod) => mod.EarthingSafetyScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গ্রাউন্ড ও আর্থিং স্ক্রল অ্যানিমেশন" />,
  }
);

export const MagnetBasicsScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/MagnetBasicsScrollStory").then(
      (mod) => mod.MagnetBasicsScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="চুম্বক ও মেরু স্ক্রল অ্যানিমেশন" />,
  }
);

export const InsideMagnetDomainsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/InsideMagnetDomainsScrollStory"
    ).then((mod) => mod.InsideMagnetDomainsScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="চুম্বকের ভেতর ও ডোমেইন অ্যানিমেশন" />,
  }
);

export const MagnetWorkingFieldScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/MagnetWorkingFieldScrollStory"
    ).then((mod) => mod.MagnetWorkingFieldScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="চৌম্বক ক্ষেত্র ও বলরেখা অ্যানিমেশন" />,
  }
);

export const MagnetIronAttractionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/MagnetIronAttractionScrollStory"
    ).then((mod) => mod.MagnetIronAttractionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লোহাকে আকর্ষণের কারণ অ্যানিমেশন" />,
  }
);

export const MagnetizationScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/MagnetizationScrollStory").then(
      (mod) => mod.MagnetizationScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="চুম্বকত্ব তৈরি ও নষ্ট অ্যানিমেশন" />,
  }
);

export const OerstedDiscoveryScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/OerstedDiscoveryScrollStory"
    ).then((mod) => mod.OerstedDiscoveryScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অয়েরস্টেডের পরীক্ষা অ্যানিমেশন" />,
  }
);

export const WireSolenoidFieldScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/WireSolenoidFieldScrollStory"
    ).then((mod) => mod.WireSolenoidFieldScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তার ও সলিনয়েডের চৌম্বক ক্ষেত্র অ্যানিমেশন" />,
  }
);

export const MagneticForceOnWireScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/MagneticForceOnWireScrollStory"
    ).then((mod) => mod.MagneticForceOnWireScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তড়িৎবাহী তারে চৌম্বক বল অ্যানিমেশন" />,
  }
);

export const ElectromagnetHistoryScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectromagnetHistoryScrollStory"
    ).then((mod) => mod.ElectromagnetHistoryScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাড়িতচুম্বক আবিষ্কারের ইতিহাস অ্যানিমেশন" />,
  }
);

export const ElectricityToMagnetFieldScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectricityToMagnetFieldScrollStory"
    ).then((mod) => mod.ElectricityToMagnetFieldScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="বিদ্যুৎ থেকে চৌম্বক ক্ষেত্র অ্যানিমেশন" />
    ),
  }
);

export const ElectromagnetControlScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectromagnetControlScrollStory"
    ).then((mod) => mod.ElectromagnetControlScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাড়িতচুম্বক নিয়ন্ত্রণ লাইভ ল্যাব" />,
  }
);

export const DcMotorStructureScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/DcMotorStructureScrollStory"
    ).then((mod) => mod.DcMotorStructureScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ডিসি মোটরের গঠন অ্যানিমেশন" />,
  }
);

export const DcMotorWorkingScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/DcMotorWorkingScrollStory").then(
      (mod) => mod.DcMotorWorkingScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ডিসি মোটরের কার্যপ্রণালী অ্যানিমেশন" />,
  }
);

export const DcMotorDesignWhyScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/DcMotorDesignWhyScrollStory"
    ).then((mod) => mod.DcMotorDesignWhyScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ডিসি মোটরের গঠনের যৌক্তিকতা অ্যানিমেশন" />,
  }
);

export const FaradayInductionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/FaradayInductionScrollStory"
    ).then((mod) => mod.FaradayInductionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফ্যারাডের আবেশ পরীক্ষা অ্যানিমেশন" />,
  }
);

export const FaradayLenzLawScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/FaradayLenzLawScrollStory").then(
      (mod) => mod.FaradayLenzLawScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ফ্যারাডে ও লেন্‌জের সূত্র অ্যানিমেশন" />,
  }
);

export const InductionApplicationsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/InductionApplicationsScrollStory"
    ).then((mod) => mod.InductionApplicationsScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="তড়িৎ চুম্বকীয় আবেশের ব্যবহার অ্যানিমেশন" />
    ),
  }
);

export const GeneratorStructureScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/GeneratorStructureScrollStory"
    ).then((mod) => mod.GeneratorStructureScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জেনারেটরের গঠন অ্যানিমেশন" />,
  }
);

export const GeneratorWorkingScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/GeneratorWorkingScrollStory"
    ).then((mod) => mod.GeneratorWorkingScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জেনারেটরের কার্যপ্রণালী অ্যানিমেশন" />,
  }
);

export const GeneratorDesignWhyScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/GeneratorDesignWhyScrollStory"
    ).then((mod) => mod.GeneratorDesignWhyScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="জেনারেটরের গঠনের যৌক্তিকতা অ্যানিমেশন" />
    ),
  }
);

export const NucleusStabilityScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/NucleusStabilityScrollStory").then(
      (mod) => mod.NucleusStabilityScrollStory
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="নিউক্লিয়াসের স্থায়িত্ব ও তেজস্ক্রিয়তা অ্যানিমেশন" />
    ),
  }
);

export const AlphaBetaGammaScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/AlphaBetaGammaScrollStory").then(
      (mod) => mod.AlphaBetaGammaScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলফা, বিটা ও গামা রশ্মি অ্যানিমেশন" />,
  }
);

export const HalfLifeDecayScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/HalfLifeDecayScrollStory").then(
      (mod) => mod.HalfLifeDecayScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অর্ধায়ু ও সূচকীয় ক্ষয় লাইভ ল্যাব" />,
  }
);

export const VacuumTubeScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/VacuumTubeScrollStory").then(
      (mod) => mod.VacuumTubeScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ভ্যাকুয়াম টিউব অ্যানিমেশন" />,
  }
);

export const TransistorScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/TransistorScrollStory").then(
      (mod) => mod.TransistorScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ট্রানজিস্টর অ্যানিমেশন" />,
  }
);

export const IntegratedCircuitScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/IntegratedCircuitScrollStory").then(
      (mod) => mod.IntegratedCircuitScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইন্টিগ্রেটেড সার্কিট (IC) অ্যানিমেশন" />,
  }
);

export const SemiconductorBasicsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/SemiconductorBasicsScrollStory"
    ).then((mod) => mod.SemiconductorBasicsScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সেমিকন্ডাক্টরের মূল ধারণা অ্যানিমেশন" />,
  }
);

export const SiliconWaferMakingScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/SiliconWaferMakingScrollStory"
    ).then((mod) => mod.SiliconWaferMakingScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সিলিকন ওয়েফার তৈরি অ্যানিমেশন" />,
  }
);

export const DopingNPTypeScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/DopingNPTypeScrollStory").then(
      (mod) => mod.DopingNPTypeScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ডোপিং, n-টাইপ ও p-টাইপ অ্যানিমেশন" />,
  }
);

export const NTypeMakingScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/NTypeMakingScrollStory").then(
      (mod) => mod.NTypeMakingScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="n-টাইপ সেমিকন্ডাক্টর তৈরি অ্যানিমেশন" />,
  }
);

export const PTypeMakingScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/PTypeMakingScrollStory").then(
      (mod) => mod.PTypeMakingScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="p-টাইপ সেমিকন্ডাক্টর তৈরি অ্যানিমেশন" />,
  }
);

export const IndustrialDopingMethodsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/IndustrialDopingMethodsScrollStory"
    ).then((mod) => mod.IndustrialDopingMethodsScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="কারখানায় ডোপিংয়ের পদ্ধতি অ্যানিমেশন" />
    ),
  }
);

export const CapacitorBasicsScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CapacitorBasicsScrollStory").then(
      (mod) => mod.CapacitorBasicsScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধারক ও ধারকত্ব স্ক্রল ল্যাব" />,
  }
);

export const CapacitorEnergyScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CapacitorEnergyScrollStory").then(
      (mod) => mod.CapacitorEnergyScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধারকে সঞ্চিত শক্তি স্ক্রল ল্যাব" />,
  }
);

export const CapacitorCombinationScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/CapacitorCombinationScrollStory"
    ).then((mod) => mod.CapacitorCombinationScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধারকের সমবায় স্ক্রল ল্যাব" />,
  }
);

export const SolidStructureAnimation = dynamic(
  () =>
    import("@/components/simulations/science/SolidStructureAnimation").then(
      (mod) => mod.SolidStructureAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="কঠিন পদার্থের গঠন অ্যানিমেশন" />,
  }
);

export const LiquidStructureAnimation = dynamic(
  () =>
    import("@/components/simulations/science/LiquidStructureAnimation").then(
      (mod) => mod.LiquidStructureAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তরল পদার্থের গঠন অ্যানিমেশন" />,
  }
);

export const GasStructureAnimation = dynamic(
  () =>
    import("@/components/simulations/science/GasStructureAnimation").then(
      (mod) => mod.GasStructureAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বায়বীয় পদার্থের গঠন অ্যানিমেশন" />,
  }
);

export const KineticTheoryAnimation = dynamic(
  () =>
    import("@/components/simulations/science/KineticTheoryAnimation").then(
      (mod) => mod.KineticTheoryAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="কণার গতিতত্ত্ব অ্যানিমেশন" />,
  }
);

export const IntermolecularForceVsKineticAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/IntermolecularForceVsKineticAnimation"
    ).then((mod) => mod.IntermolecularForceVsKineticAnimation),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="আকর্ষণ বল ও গতিশক্তির তুলনা অ্যানিমেশন" />
    ),
  }
);

export const IntermolecularForceVsKineticScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/IntermolecularForceVsKineticScrollStory"
    ).then((mod) => mod.IntermolecularForceVsKineticScrollStory),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="আকর্ষণ বল ও গতিশক্তির স্ক্রল অ্যানিমেশন" />
    ),
  }
);

export const MatterZoom3DLab = dynamic(
  () =>
    import("@/components/simulations/science/MatterZoom3DLab").then(
      (mod) => mod.MatterZoom3DLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="৩ডি পদার্থ জুম অ্যানিমেশন" />,
  }
);

export const CandleBurningAnimation = dynamic(
  () =>
    import("@/components/simulations/science/CandleBurningAnimation").then(
      (mod) => mod.CandleBurningAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="মোমবাতি প্রজ্বলন অ্যানিমেশন" />,
  }
);

export const DiffusionVsEffusionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/DiffusionVsEffusionAnimation").then(
      (mod) => mod.DiffusionVsEffusionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ব্যাপন বনাম নিঃসরণ অ্যানিমেশন" />,
  }
);

export const DiffusionScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/DiffusionScrollStory").then(
      (mod) => mod.DiffusionScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ব্যাপন স্ক্রল অ্যানিমেশন" />,
  }
);

export const EffusionScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/EffusionScrollStory").then(
      (mod) => mod.EffusionScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নিঃসরণ স্ক্রল অ্যানিমেশন" />,
  }
);

export const MeltingBoilingCurveAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/MeltingBoilingCurveAnimation"
    ).then((mod) => mod.MeltingBoilingCurveAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপ প্রদানের লেখচিত্র অ্যানিমেশন" />,
  }
);

export const DistillationScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/DistillationScrollStory").then(
      (mod) => mod.DistillationScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পাতন স্ক্রল অ্যানিমেশন" />,
  }
);

export const SublimationScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/SublimationScrollStory").then(
      (mod) => mod.SublimationScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ঊর্ধ্বপাতন স্ক্রল অ্যানিমেশন" />,
  }
);

export const AtomVsMoleculeAnimation = dynamic(
  () =>
    import("@/components/simulations/science/AtomVsMoleculeAnimation").then(
      (mod) => mod.AtomVsMoleculeAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পরমাণু ও অণুর পার্থক্য অ্যানিমেশন" />,
  }
);

export const ElementZoom3DLab = dynamic(
  () =>
    import("@/components/simulations/science/ElementZoom3DLab").then(
      (mod) => mod.ElementZoom3DLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="মৌলিক পদার্থের ৩ডি জুম অ্যানিমেশন" />,
  }
);

export const CompoundZoom3DLab = dynamic(
  () =>
    import("@/components/simulations/science/CompoundZoom3DLab").then(
      (mod) => mod.CompoundZoom3DLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="যৌগিক পদার্থের ৩ডি জুম অ্যানিমেশন" />,
  }
);

export const SymbolAndFormulaBuilderAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/SymbolAndFormulaBuilderAnimation"
    ).then((mod) => mod.SymbolAndFormulaBuilderAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতীক ও সংকেত তৈরির ল্যাব" />,
  }
);

export const AtomParticlesLocationAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/AtomParticlesLocationAnimation"
    ).then((mod) => mod.AtomParticlesLocationAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পরমাণুর সাংগঠনিক কণা অ্যানিমেশন" />,
  }
);

export const AtomParticlesLocation3DLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/AtomParticlesLocation3DLab"
    ).then((mod) => mod.AtomParticlesLocation3DLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="৩ডি পরমাণুর কণা ও অবস্থান ল্যাব" />,
  }
);

export const RutherfordGoldFoilAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/RutherfordGoldFoilAnimation"
    ).then((mod) => mod.RutherfordGoldFoilAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আলফা-কণা বিচ্ছুরণ পরীক্ষা অ্যানিমেশন" />,
  }
);

export const RutherfordModel3DLab = dynamic(
  () =>
    import("@/components/simulations/science/RutherfordModel3DLab").then(
      (mod) => mod.RutherfordModel3DLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাদারফোর্ডের ৩ডি সৌর মডেল" />,
  }
);

export const RutherfordLimitationAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/RutherfordLimitationAnimation"
    ).then((mod) => mod.RutherfordLimitationAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাদারফোর্ড মডেলের সীমাবদ্ধতা অ্যানিমেশন" />,
  }
);

export const RutherfordPostulateAAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/RutherfordPostulateAAnimation"
    ).then((mod) => mod.RutherfordPostulateAAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাদারফোর্ড স্বীকার্য (a) অ্যানিমেশন" />,
  }
);

export const RutherfordPostulateBAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/RutherfordPostulateBAnimation"
    ).then((mod) => mod.RutherfordPostulateBAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাদারফোর্ড স্বীকার্য (b) অ্যানিমেশন" />,
  }
);

export const RutherfordPostulateCAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/RutherfordPostulateCAnimation"
    ).then((mod) => mod.RutherfordPostulateCAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাদারফোর্ড স্বীকার্য (c) অ্যানিমেশন" />,
  }
);

export const RutherfordPostulateDAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/RutherfordPostulateDAnimation"
    ).then((mod) => mod.RutherfordPostulateDAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাদারফোর্ড স্বীকার্য (d) অ্যানিমেশন" />,
  }
);

export const BohrPostulatesEnergyLevelsAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/BohrPostulatesEnergyLevelsAnimation"
    ).then((mod) => mod.BohrPostulatesEnergyLevelsAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বোর শক্তিস্তর অ্যানিমেশন" />,
  }
);

export const BohrElectronJumpAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/BohrElectronJumpAnimation"
    ).then((mod) => mod.BohrElectronJumpAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইলেকট্রনের শক্তি শোষণ ও বিকিরণ" />,
  }
);

export const ElectronConfigBuilderAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectronConfigBuilderAnimation"
    ).then((mod) => mod.ElectronConfigBuilderAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইলেকট্রন বিন্যাস অ্যানিমেশন" />,
  }
);

export const AufbauDiagonalDiagramAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/AufbauDiagonalDiagramAnimation"
    ).then((mod) => mod.AufbauDiagonalDiagramAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আউফবাউ ডায়াগ্রাম অ্যানিমেশন" />,
  }
);

export const ElectronConfigExceptionAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectronConfigExceptionAnimation"
    ).then((mod) => mod.ElectronConfigExceptionAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ব্যতিক্রমী ইলেকট্রন বিন্যাস অ্যানিমেশন" />,
  }
);

export const AufbauAtomFillerAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/AufbauAtomFillerAnimation"
    ).then((mod) => mod.AufbauAtomFillerAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইলেকট্রন ভর্তির আউফবাউ অ্যানিমেশন" />,
  }
);

export const PauliExclusionAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PauliExclusionAnimation"
    ).then((mod) => mod.PauliExclusionAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পাউলির বর্জন নীতি অ্যানিমেশন" />,
  }
);

export const HydrogenSevenIsotopesAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/HydrogenSevenIsotopesAnimation"
    ).then((mod) => mod.HydrogenSevenIsotopesAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="হাইড্রোজেনের ৭টি আইসোটোপ অ্যানিমেশন" />,
  }
);

export const IsotopeIsobarIsotoneAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/IsotopeIsobarIsotoneAnimation"
    ).then((mod) => mod.IsotopeIsobarIsotoneAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আইসোটোপ, আইসোবার ও আইসোটোন তুলনা" />,
  }
);

export const PeriodicTableHistoryAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicTableHistoryAnimation"
    ).then((mod) => mod.PeriodicTableHistoryAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পর্যায় সারণির ইতিহাস টাইমলাইন" />,
  }
);

export const ModernPeriodicTableLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ModernPeriodicTableLab"
    ).then((mod) => mod.ModernPeriodicTableLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আধুনিক পর্যায় সারণি (১১৮টি মৌল)" />,
  }
);

export const PeriodicTableCharacteristicsLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicTableCharacteristicsLab"
    ).then((mod) => mod.PeriodicTableCharacteristicsLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পর্যায় সারণির বৈশিষ্ট্য এক্সপ্লোরার" />,
  }
);

export const PeriodicTableSlice = dynamic(
  () =>
    import("@/components/simulations/science/PeriodicTableSlice").then(
      (mod) => mod.PeriodicTableSlice
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পর্যায় সারণির সংশ্লিষ্ট অংশ" />,
  }
);

export const ElectronConfigPositionFinderLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectronConfigPositionFinderLab"
    ).then((mod) => mod.ElectronConfigPositionFinderLab),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="ইলেকট্রন বিন্যাস থেকে মৌলের অবস্থান নির্ণয়" />
    ),
  }
);

export const MetallicPropertyAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicPropertyAnimations"
    ).then((mod) => mod.MetallicPropertyAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতব ধর্ম অ্যানিমেশন" />,
  }
);

export const NonMetallicPropertyAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicPropertyAnimations"
    ).then((mod) => mod.NonMetallicPropertyAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অধাতব ধর্ম অ্যানিমেশন" />,
  }
);

export const AtomicRadiusAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicPropertyAnimations"
    ).then((mod) => mod.AtomicRadiusAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পারমাণবিক ব্যাসার্ধ অ্যানিমেশন" />,
  }
);

export const IonizationEnergyAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicPropertyAnimations"
    ).then((mod) => mod.IonizationEnergyAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আয়নিকরণ শক্তি অ্যানিমেশন" />,
  }
);

export const ElectronAffinityAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicPropertyAnimations"
    ).then((mod) => mod.ElectronAffinityAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইলেকট্রন আসক্তি অ্যানিমেশন" />,
  }
);

export const ElectronegativityAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/PeriodicPropertyAnimations"
    ).then((mod) => mod.ElectronegativityAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তড়িৎ ঋণাত্মকতা অ্যানিমেশন" />,
  }
);

export const SpecialGroupNamesLab = dynamic(
  () =>
    import("@/components/simulations/science/SpecialGroupNamesLab").then(
      (mod) => mod.SpecialGroupNamesLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বিভিন্ন গ্রুপের বিশেষ নাম এক্সপ্লোরার" />,
  }
);

export const SameGroupSamePropertiesAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/SameGroupSamePropertiesAnimation"
    ).then((mod) => mod.SameGroupSamePropertiesAnimation),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="একই গ্রুপের মৌলগুলোর একই রাসায়নিক ধর্ম অ্যানিমেশন" />
    ),
  }
);

export const ChemicalBondFormationAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChemicalBondFormationAnimation"
    ).then((mod) => mod.ChemicalBondFormationAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাসায়নিক বন্ধন গঠন অ্যানিমেশন" />,
  }
);

export const ValenceVsValencyLab = dynamic(
  () =>
    import("@/components/simulations/science/ValenceVsValencyLab").then(
      (mod) => mod.ValenceVsValencyLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="যোজ্যতা ইলেকট্রন বনাম যোজনী ল্যাব" />,
  }
);

export const ChemicalFormulaCrissCrossLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChemicalFormulaCrissCrossLab"
    ).then((mod) => mod.ChemicalFormulaCrissCrossLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ক্রিস-ক্রস রাসায়নিক সংকেত নির্মাতা" />,
  }
);

export const MolecularVsStructuralFormulaLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/MolecularVsStructuralFormulaLab"
    ).then((mod) => mod.MolecularVsStructuralFormulaLab),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="আণবিক সংকেত বনাম গাঠনিক সংকেত অ্যানিমেশন" />
    ),
  }
);

export const CationFormationAnimation = dynamic(
  () =>
    import("@/components/simulations/science/CationAndAnionAnimations").then(
      (mod) => mod.CationFormationAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ক্যাটায়ন (+) গঠন অ্যানিমেশন" />,
  }
);

export const AnionFormationAnimation = dynamic(
  () =>
    import("@/components/simulations/science/CationAndAnionAnimations").then(
      (mod) => mod.AnionFormationAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অ্যানায়ন (−) গঠন অ্যানিমেশন" />,
  }
);

export const IonicBondBeforeAfterLab = dynamic(
  () =>
    import("@/components/simulations/science/IonicBondBeforeAfterLab").then(
      (mod) => mod.IonicBondBeforeAfterLab
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="আয়নিক বন্ধন আগের ও পরের অবস্থা অ্যানিমেশন" />
    ),
  }
);

export const IonicBondScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/IonicBondScrollStory").then(
      (mod) => mod.IonicBondScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আয়নিক বন্ধন স্ক্রল অ্যানিমেশন" />,
  }
);

export const CovalentBondBeforeAfterLab = dynamic(
  () =>
    import("@/components/simulations/science/CovalentBondBeforeAfterLab").then(
      (mod) => mod.CovalentBondBeforeAfterLab
    ),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="সমযোজী বন্ধন আগের ও পরের অবস্থা অ্যানিমেশন" />
    ),
  }
);

export const CovalentBondScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/CovalentBondScrollStory").then(
      (mod) => mod.CovalentBondScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমযোজী বন্ধন স্ক্রল অ্যানিমেশন" />,
  }
);

export const IonicCrystalBrittlenessAnimation = dynamic(
  () =>
    import("@/components/simulations/science/IonicPropertiesAnimations").then(
      (mod) => mod.IonicCrystalBrittlenessAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আয়নিক স্ফটিকের ভঙ্গুরতা অ্যানিমেশন" />,
  }
);

export const IonicMeltingPointAnimation = dynamic(
  () =>
    import("@/components/simulations/science/IonicPropertiesAnimations").then(
      (mod) => mod.IonicMeltingPointAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উচ্চ গলনাঙ্ক তুলনা অ্যানিমেশন" />,
  }
);

export const IonicSolubilityInWaterAnimation = dynamic(
  () =>
    import("@/components/simulations/science/IonicPropertiesAnimations").then(
      (mod) => mod.IonicSolubilityInWaterAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পানিতে দ্রবণীয়তা অ্যানিমেশন" />,
  }
);

export const IonicConductivityAnimation = dynamic(
  () =>
    import("@/components/simulations/science/IonicPropertiesAnimations").then(
      (mod) => mod.IonicConductivityAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বিদ্যুৎ পরিবাহিতা পরীক্ষা অ্যানিমেশন" />,
  }
);

export const CovalentMeltingPointAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/CovalentPropertiesAnimations"
    ).then((mod) => mod.CovalentMeltingPointAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমযোজী গলনাঙ্ক অ্যানিমেশন" />,
  }
);

export const CovalentConductivityAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/CovalentPropertiesAnimations"
    ).then((mod) => mod.CovalentConductivityAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমযোজী বিদ্যুৎ পরিবাহিতা অ্যানিমেশন" />,
  }
);

export const CovalentSolubilityAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/CovalentPropertiesAnimations"
    ).then((mod) => mod.CovalentSolubilityAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমযোজী দ্রবণীয়তা অ্যানিমেশন" />,
  }
);

export const DiamondVsGraphiteAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/CovalentPropertiesAnimations"
    ).then((mod) => mod.DiamondVsGraphiteAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="হীরক বনাম গ্রাফাইট অ্যানিমেশন" />,
  }
);

export const MetallicPropertiesLab = dynamic(
  () =>
    import("@/components/simulations/science/MetallicPropertiesLab").then(
      (mod) => mod.MetallicPropertiesLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতব বন্ধন ও বৈশিষ্ট্য ল্যাব" />,
  }
);

export const MetallicBondScrollStory = dynamic(
  () =>
    import("@/components/simulations/science/MetallicBondScrollStory").then(
      (mod) => mod.MetallicBondScrollStory
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতব বন্ধন স্ক্রল অ্যানিমেশন" />,
  }
);

export const MetalElectricalConductivityAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/MetallicDetailedPropertiesAnimations"
    ).then((mod) => mod.MetalElectricalConductivityAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতুর বিদ্যুৎ পরিবাহিতা অ্যানিমেশন" />,
  }
);

export const MetalHeatConductivityAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/MetallicDetailedPropertiesAnimations"
    ).then((mod) => mod.MetalHeatConductivityAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতুর তাপ পরিবাহিতা অ্যানিমেশন" />,
  }
);

export const MetalMalleabilityAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/MetallicDetailedPropertiesAnimations"
    ).then((mod) => mod.MetalMalleabilityAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতুর নমনীয়তা অ্যানিমেশন" />,
  }
);

export const MetalLustreAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/MetallicDetailedPropertiesAnimations"
    ).then((mod) => mod.MetalLustreAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতব ঔজ্জ্বল্য অ্যানিমেশন" />,
  }
);

export const MetalMeltingPointAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/MetallicDetailedPropertiesAnimations"
    ).then((mod) => mod.MetalMeltingPointAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতুর গলনাঙ্ক তুলনা অ্যানিমেশন" />,
  }
);

export const MoleBalanceExplorerLab = dynamic(
  () =>
    import("@/components/simulations/science/MoleConceptAnimations").then(
      (mod) => mod.MoleBalanceExplorerLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="মোল, ভর ও কণা সংখ্যার ল্যাব" />,
  }
);

export const MolarVolumeGasLab = dynamic(
  () =>
    import("@/components/simulations/science/MoleConceptAnimations").then(
      (mod) => mod.MolarVolumeGasLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গ্যাসের মোলার আয়তন ল্যাব" />,
  }
);

export const MolarSolutionLab = dynamic(
  () =>
    import("@/components/simulations/science/MoleConceptAnimations").then(
      (mod) => mod.MolarSolutionLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="মোলার দ্রবণ প্রস্তুতি ল্যাব" />,
  }
);

export const PercentCompositionBarLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/CompositionAndFormulaAnimations"
    ).then((mod) => mod.PercentCompositionBarLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শতকরা সংযুতি ভিজ্যুয়ালাইজার" />,
  }
);

export const EmpiricalFormulaStepLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/CompositionAndFormulaAnimations"
    ).then((mod) => mod.EmpiricalFormulaStepLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="স্থূল সংকেত নির্ণয় ল্যাব" />,
  }
);

export const EmpiricalVsMolecularLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/CompositionAndFormulaAnimations"
    ).then((mod) => mod.EmpiricalVsMolecularLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="স্থূল থেকে আণবিক সংকেত ল্যাব" />,
  }
);

export const PercentCompositionFormulaWalkthrough = dynamic(
  () =>
    import(
      "@/components/simulations/science/PercentCompositionFormulaWalkthrough"
    ).then((mod) => mod.PercentCompositionFormulaWalkthrough),
  {
    ssr: false,
    loading: () => (
      <LabSkeleton label="শতকরা সংযুতির সূত্র ও ঐকিক নিয়ম অ্যানিমেশন" />
    ),
  }
);

export const ReactionBondRearrangementLab = dynamic(
  () =>
    import("@/components/simulations/science/ChemicalReactionAnimations").then(
      (mod) => mod.ReactionBondRearrangementLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাসায়নিক বিক্রিয়ার বন্ধন পুনর্বিন্যাস" />,
  }
);

export const EquationBalancerLab = dynamic(
  () =>
    import("@/components/simulations/science/ChemicalReactionAnimations").then(
      (mod) => mod.EquationBalancerLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমীকরণ সমতাকরণ ল্যাব" />,
  }
);

export const ReactionMechanismScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ReactionMechanismScrollStory"
    ).then((mod) => mod.ReactionMechanismScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাসায়নিক বিক্রিয়ার কৌশল স্ক্রল অ্যানিমেশন" />,
  }
);

export const EquationWritingRulesScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EquationWritingRulesScrollStory"
    ).then((mod) => mod.EquationWritingRulesScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমীকরণ লেখার নিয়ম স্ক্রল অ্যানিমেশন" />,
  }
);

export const EquationBalancingScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EquationBalancingScrollStory"
    ).then((mod) => mod.EquationBalancingScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমতাকরণ পদ্ধতি স্ক্রল অ্যানিমেশন" />,
  }
);

export const LimitingReactantLab = dynamic(
  () =>
    import("@/components/simulations/science/StoichiometryLabs").then(
      (mod) => mod.LimitingReactantLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লিমিটিং বিক্রিয়ক ল্যাব" />,
  }
);

export const PercentYieldLab = dynamic(
  () =>
    import("@/components/simulations/science/StoichiometryLabs").then(
      (mod) => mod.PercentYieldLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উৎপাদের শতকরা পরিমাণ ল্যাব" />,
  }
);

export const PhysicalChangeAnimation = dynamic(
  () =>
    import("@/components/simulations/science/MatterChangeAnimations").then(
      (mod) => mod.PhysicalChangeAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ভৌত পরিবর্তন অ্যানিমেশন" />,
  }
);

export const ChemicalChangeAnimation = dynamic(
  () =>
    import("@/components/simulations/science/MatterChangeAnimations").then(
      (mod) => mod.ChemicalChangeAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাসায়নিক পরিবর্তন অ্যানিমেশন" />,
  }
);

export const IrreversibleReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/ReactionDirectionAnimations").then(
      (mod) => mod.IrreversibleReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="একমুখী বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const ReversibleReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/ReactionDirectionAnimations").then(
      (mod) => mod.ReversibleReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="উভমুখী বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const ExothermicReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/ReactionHeatAnimations").then(
      (mod) => mod.ExothermicReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপোৎপাদী বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const EndothermicReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/ReactionHeatAnimations").then(
      (mod) => mod.EndothermicReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপহারী বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const ExothermicReactionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ExothermicReactionScrollStory"
    ).then((mod) => mod.ExothermicReactionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপোৎপাদী বিক্রিয়া স্ক্রল অ্যানিমেশন" />,
  }
);

export const EndothermicReactionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EndothermicReactionScrollStory"
    ).then((mod) => mod.EndothermicReactionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপহারী বিক্রিয়া স্ক্রল অ্যানিমেশন" />,
  }
);

export const RedoxElectronTransferAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RedoxAndOxidationLabs").then(
      (mod) => mod.RedoxElectronTransferAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রেডক্স ইলেকট্রন স্থানান্তর অ্যানিমেশন" />,
  }
);

export const NonRedoxComparisonAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RedoxAndOxidationLabs").then(
      (mod) => mod.NonRedoxComparisonAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নন-রেডক্স বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const OxidationNumberCalculatorLab = dynamic(
  () =>
    import("@/components/simulations/science/RedoxAndOxidationLabs").then(
      (mod) => mod.OxidationNumberCalculatorLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জারণ সংখ্যা নির্ণয় ল্যাব" />,
  }
);

export const RedoxReactionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/RedoxReactionScrollStory"
    ).then((mod) => mod.RedoxReactionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রেডক্স বিক্রিয়া স্ক্রল অ্যানিমেশন" />,
  }
);

export const NonRedoxReactionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/NonRedoxReactionScrollStory"
    ).then((mod) => mod.NonRedoxReactionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নন-রেডক্স বিক্রিয়া স্ক্রল অ্যানিমেশন" />,
  }
);

export const OxidationNumberScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/OxidationNumberScrollStory"
    ).then((mod) => mod.OxidationNumberScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জারণ সংখ্যা নির্ণয় স্ক্রল অ্যানিমেশন" />,
  }
);

export const OxidationRulesScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/OxidationRulesScrollStory"
    ).then((mod) => mod.OxidationRulesScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জারণ সংখ্যা নির্ণয়ের ৭টি নিয়ম স্ক্রল অ্যানিমেশন" />,
  }
);

export const SimultaneousRedoxAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/SimultaneousRedoxAnimation"
    ).then((mod) => mod.SimultaneousRedoxAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="যুগপৎ জারণ-বিজারণ অ্যানিমেশন" />,
  }
);

export const SimultaneousRedoxScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/SimultaneousRedoxScrollStory"
    ).then((mod) => mod.SimultaneousRedoxScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="যুগপৎ ক্রিয়া স্ক্রল অ্যানিমেশন" />,
  }
);

export const AdditionReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/FourRedoxTypesAnimation").then(
      (mod) => mod.AdditionReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সংযোজন বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const DecompositionReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/FourRedoxTypesAnimation").then(
      (mod) => mod.DecompositionReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বিয়োজন বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const DisplacementReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/FourRedoxTypesAnimation").then(
      (mod) => mod.DisplacementReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রতিস্থাপন বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const CombustionReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/FourRedoxTypesAnimation").then(
      (mod) => mod.CombustionReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="দহন বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const NeutralizationReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/NonRedoxSpecialAnimations").then(
      (mod) => mod.NeutralizationReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রশমন বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const PrecipitationReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/NonRedoxSpecialAnimations").then(
      (mod) => mod.PrecipitationReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অধঃক্ষেপণ বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const HydrolysisReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/SpecialReactionAnimations").then(
      (mod) => mod.HydrolysisReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="আর্দ্রবিশ্লেষণ বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const HydrationReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/SpecialReactionAnimations").then(
      (mod) => mod.HydrationReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পানিযোজন বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const IsomerizationReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/SpecialReactionAnimations").then(
      (mod) => mod.IsomerizationReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সমানুকরণ বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const PolymerizationReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/SpecialReactionAnimations").then(
      (mod) => mod.PolymerizationReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পলিমারকরণ বিক্রিয়া অ্যানিমেশন" />,
  }
);

export const RustingReactionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RealWorldReactionAnimations").then(
      (mod) => mod.RustingReactionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লোহায় মরিচা পড়া অ্যানিমেশন" />,
  }
);

export const MetalCorrosionShieldAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RealWorldReactionAnimations").then(
      (mod) => mod.MetalCorrosionShieldAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="Cu ও Al-এর ক্ষয়রোধ অ্যানিমেশন" />,
  }
);

export const StingNeutralizationAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RealWorldReactionAnimations").then(
      (mod) => mod.StingNeutralizationAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পিঁপড়া ও মৌমাছির কামড় নিরাময় অ্যানিমেশন" />,
  }
);

export const RespirationEnergyAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RealWorldReactionAnimations").then(
      (mod) => mod.RespirationEnergyAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শ্বসন প্রক্রিয়ায় শক্তি উৎপাদন অ্যানিমেশন" />,
  }
);

export const NaturalGasCombustionAnimation = dynamic(
  () =>
    import("@/components/simulations/science/RealWorldReactionAnimations").then(
      (mod) => mod.NaturalGasCombustionAnimation
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="প্রাকৃতিক গ্যাস দহন অ্যানিমেশন" />,
  }
);

export const EquilibriumBasicsAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/EquilibriumBasicsAndConcLabs"
    ).then((mod) => mod.EquilibriumBasicsAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লা-শাতেলিয়ার নীতি অ্যানিমেশন" />,
  }
);

export const ConcentrationEffectAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/EquilibriumBasicsAndConcLabs"
    ).then((mod) => mod.ConcentrationEffectAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ঘনমাত্রার প্রভাব ল্যাব" />,
  }
);

export const LeChatelierIntroScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/LeChatelierIntroScrollStory"
    ).then((mod) => mod.LeChatelierIntroScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লা-শাতেলিয়ার নীতি স্ক্রল অ্যানিমেশন" />,
  }
);

export const PressureEquilibriumScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/PressureEquilibriumScrollStory"
    ).then((mod) => mod.PressureEquilibriumScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সাম্যাবস্থায় চাপের প্রভাব স্ক্রল অ্যানিমেশন" />,
  }
);

export const TemperatureEquilibriumScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/TemperatureEquilibriumScrollStory"
    ).then((mod) => mod.TemperatureEquilibriumScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সাম্যাবস্থায় তাপের প্রভাব স্ক্রল অ্যানিমেশন" />,
  }
);

export const BondEnergyVsIntermolecularLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChemistryEnergyIntroLabs"
    ).then((mod) => mod.BondEnergyVsIntermolecularLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বন্ধন শক্তি বনাম আন্তঃআণবিক শক্তি" />,
  }
);

export const BondEnergyReactionCalculatorLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChemistryEnergyIntroLabs"
    ).then((mod) => mod.BondEnergyReactionCalculatorLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বন্ধন শক্তি থেকে ΔH ক্যালকুলেটর" />,
  }
);

export const EnergyTransformationLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChemistryEnergyIntroLabs"
    ).then((mod) => mod.EnergyTransformationLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাসায়নিক শক্তির রূপান্তর ল্যাব" />,
  }
);

export const EnergyUnitConverterLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChemistryEnergyIntroLabs"
    ).then((mod) => mod.EnergyUnitConverterLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="শক্তির একক রূপান্তর ক্যালকুলেটর" />,
  }
);

export const ExothermicContinuousAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/ExothermicDeepAnimations"
    ).then((mod) => mod.ExothermicContinuousAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপোৎপাদী বিক্রিয়ার অ্যানিমেশন" />,
  }
);

export const ExothermicDeepScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ExothermicDeepScrollStory"
    ).then((mod) => mod.ExothermicDeepScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপোৎপাদী বিক্রিয়ার স্ক্রল অ্যানিমেশন" />,
  }
);

export const EndothermicContinuousAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/EndothermicDeepAnimations"
    ).then((mod) => mod.EndothermicContinuousAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপহারী বিক্রিয়ার অ্যানিমেশন" />,
  }
);

export const EndothermicDeepScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EndothermicDeepScrollStory"
    ).then((mod) => mod.EndothermicDeepScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তাপহারী বিক্রিয়ার স্ক্রল অ্যানিমেশন" />,
  }
);

export const InternalVsBondFormulaLab = dynamic(
  () =>
    import("@/components/simulations/science/DeltaHCalculationLabs").then(
      (mod) => mod.InternalVsBondFormulaLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="অভ্যন্তরীণ শক্তি থেকে ΔH ল্যাব" />,
  }
);

export const StepByStepBondDeltaHLab = dynamic(
  () =>
    import("@/components/simulations/science/DeltaHCalculationLabs").then(
      (mod) => mod.StepByStepBondDeltaHLab
    ),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বন্ধন শক্তি থেকে ΔH সমাধান ল্যাব" />,
  }
);

export const CombinedDeltaHMethodsAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/CombinedDeltaHMethodsAnimation"
    ).then((mod) => mod.CombinedDeltaHMethodsAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="E₂ − E₁ ও B₁ − B₂ সম্মিলিত অ্যানিমেশন" />,
  }
);

export const DeltaHTwoMethodsScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/DeltaHTwoMethodsScrollStory"
    ).then((mod) => mod.DeltaHTwoMethodsScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="দুই পদ্ধতিতে ΔH স্ক্রল অ্যানিমেশন" />,
  }
);

export const BondDeltaHSolverScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/BondDeltaHSolverScrollStory"
    ).then((mod) => mod.BondDeltaHSolverScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="CH₄ + 2O₂ সমাধান স্ক্রল অ্যানিমেশন" />,
  }
);

export const EnergyConversionUsesScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EnergyUsesScrollStoriesA"
    ).then((mod) => mod.EnergyConversionUsesScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাসায়নিক শক্তির রূপান্তর স্ক্রল অ্যানিমেশন" />,
  }
);

export const PhotosynthesisAndLifeScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EnergyUsesScrollStoriesA"
    ).then((mod) => mod.PhotosynthesisAndLifeScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="সালোকসংশ্লেষণ ও ব্যবহার স্ক্রল অ্যানিমেশন" />,
  }
);

export const FossilFuelConservationScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EnergyUsesScrollStoriesA"
    ).then((mod) => mod.FossilFuelConservationScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জীবাশ্ম জ্বালানির যথাযথ ব্যবহার স্ক্রল অ্যানিমেশন" />,
  }
);

export const FuelPurityAcidRainScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EnergyUsesScrollStoriesB"
    ).then((mod) => mod.FuelPurityAcidRainScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="জ্বালানির বিশুদ্ধতা ও এসিড বৃষ্টি স্ক্রল অ্যানিমেশন" />,
  }
);

export const GlobalWarmingGreenhouseScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EnergyUsesScrollStoriesB"
    ).then((mod) => mod.GlobalWarmingGreenhouseScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গ্রিনহাউস প্রভাব ও বৈশ্বিক উষ্ণায়ন স্ক্রল অ্যানিমেশন" />,
  }
);

export const EthanolFuelScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/EnergyUsesScrollStoriesB"
    ).then((mod) => mod.EthanolFuelScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইথানল জ্বালানি স্ক্রল অ্যানিমেশন" />,
  }
);

export const ElectrochemicalCellTypesLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectrochemicalCellTypesLab"
    ).then((mod) => mod.ElectrochemicalCellTypesLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তড়িৎ রাসায়নিক কোষের তুলনা" />,
  }
);

export const DaniellCellWorkingScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/DaniellCellWorkingScrollStory"
    ).then((mod) => mod.DaniellCellWorkingScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ডেনিয়েল কোষের কার্যপ্রণালি স্ক্রল অ্যানিমেশন" />,
  }
);

export const MoltenNaClElectrolysisScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/MoltenNaClElectrolysisScrollStory"
    ).then((mod) => mod.MoltenNaClElectrolysisScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গলিত NaCl তড়িৎ বিশ্লেষণ স্ক্রল অ্যানিমেশন" />,
  }
);

export const ChlorineLitmusTestAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChlorineLitmusTestAnimation"
    ).then((mod) => mod.ChlorineLitmusTestAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ক্লোরিন গ্যাসের লিটমাস পরীক্ষা" />,
  }
);

export const AqueousNaClElectrolysisScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/AqueousNaClElectrolysisScrollStory"
    ).then((mod) => mod.AqueousNaClElectrolysisScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গাঢ় NaCl দ্রবণের তড়িৎ বিশ্লেষণ স্ক্রল অ্যানিমেশন" />,
  }
);

export const SelectiveDischargeLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/SelectiveDischargeLab"
    ).then((mod) => mod.SelectiveDischargeLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="তড়িৎ রাসায়নিক সারি ও আয়ন নির্বাচন ল্যাব" />,
  }
);

export const WaterElectrolysisScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/WaterElectrolysisScrollStory"
    ).then((mod) => mod.WaterElectrolysisScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="বিশুদ্ধ পানির তড়িৎ বিশ্লেষণ স্ক্রল অ্যানিমেশন" />,
  }
);

export const WaterGasTestLab = dynamic(
  () =>
    import(
      "@/components/simulations/science/WaterGasTestLab"
    ).then((mod) => mod.WaterGasTestLab),
  {
    ssr: false,
    loading: () => <LabSkeleton label="H₂ ও O₂ গ্যাস শনাক্তকরণ ল্যাব" />,
  }
);

export const MetalExtractionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/MetalExtractionScrollStory"
    ).then((mod) => mod.MetalExtractionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতু নিষ্কাশন (Al) স্ক্রল অ্যানিমেশন" />,
  }
);

export const MetalRefiningScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/MetalRefiningScrollStory"
    ).then((mod) => mod.MetalRefiningScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ধাতু বিশুদ্ধকরণ (Cu) স্ক্রল অ্যানিমেশন" />,
  }
);

export const ElectroplatingScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/ElectroplatingScrollStory"
    ).then((mod) => mod.ElectroplatingScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ইলেকট্রোপ্লেটিং স্ক্রল অ্যানিমেশন" />,
  }
);

export const GalvanicCellStructureScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/GalvanicCellStructureScrollStory"
    ).then((mod) => mod.GalvanicCellStructureScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="গ্যালভানিক কোষের গঠন স্ক্রল অ্যানিমেশন" />,
  }
);

export const SaltBridgeAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/SaltBridgeAnimation"
    ).then((mod) => mod.SaltBridgeAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লবণ সেতুর কাজ অ্যানিমেশন" />,
  }
);

export const DryCellStructureScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/DryCellStructureScrollStory"
    ).then((mod) => mod.DryCellStructureScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ড্রাই সেলের গঠন স্ক্রল অ্যানিমেশন" />,
  }
);

export const DryCellWorkingScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/DryCellWorkingScrollStory"
    ).then((mod) => mod.DryCellWorkingScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="ড্রাই সেলের কার্যপ্রণালি স্ক্রল অ্যানিমেশন" />,
  }
);

export const SaltBridgeScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/SaltBridgeScrollStory"
    ).then((mod) => mod.SaltBridgeScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="লবণ সেতুর স্ক্রল অ্যানিমেশন" />,
  }
);

export const NuclearPowerPlantScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/NuclearPowerPlantScrollStory"
    ).then((mod) => mod.NuclearPowerPlantScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="পারমাণবিক বিদ্যুৎকেন্দ্র স্ক্রল অ্যানিমেশন" />,
  }
);

export const ChemicalVsNuclearAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChemicalVsNuclearAnimation"
    ).then((mod) => mod.ChemicalVsNuclearAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="রাসায়নিক বনাম নিউক্লিয়ার বিক্রিয়ার তুলনা" />,
  }
);

export const NuclearFissionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/NuclearFissionScrollStory"
    ).then((mod) => mod.NuclearFissionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নিউক্লিয়ার ফিশন স্ক্রল অ্যানিমেশন" />,
  }
);

export const ChainReactionAnimation = dynamic(
  () =>
    import(
      "@/components/simulations/science/ChainReactionAnimation"
    ).then((mod) => mod.ChainReactionAnimation),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নিউক্লিয়ার চেইন বিক্রিয়া সিমুলেশন" />,
  }
);

export const NuclearFusionScrollStory = dynamic(
  () =>
    import(
      "@/components/simulations/science/NuclearFusionScrollStory"
    ).then((mod) => mod.NuclearFusionScrollStory),
  {
    ssr: false,
    loading: () => <LabSkeleton label="নিউক্লিয়ার ফিউশন স্ক্রল অ্যানিমেশন" />,
  }
);
