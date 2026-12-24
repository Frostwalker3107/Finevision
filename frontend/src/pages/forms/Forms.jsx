import React, { useState } from "react";

import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  MenuItem,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import { Close, EditOutlined, SaveOutlined } from "@mui/icons-material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

// --------------------------------------------------
// Form field configuration
// --------------------------------------------------

const field = (name, label, type = "text", options = []) => ({
  name,
  label,
  type,
  options,
});

const FORMS_CONFIG = [
  {
    id: "orthoptic",
    title: "Orthoptic Workup Sheet",
    sections: [
      {
        title: "Patient History",
        fields: [
          field("chiefComplaints", "Chief Complaints", "multiline"),
          field("associatedSymptoms", "Associated Symptoms", "multiline"),
          field("nearWork", "Hours of Near Work / Computer Use", "multiline"),
          field(
            "previousTreatment",
            "Previous Orthoptic Treatment",
            "multiline",
          ),
          field(
            "generalHealth",
            "General Health and Medication Details",
            "multiline",
          ),
        ],
      },
      {
        title: "Vision",
        fields: [
          field("unaidedRight", "Unaided - Right Eye"),
          field("unaidedLeft", "Unaided - Left Eye"),
          field("aidedRight", "Aided - Right Eye"),
          field("aidedLeft", "Aided - Left Eye"),
          field("pinholeRight", "Pinhole - Right Eye"),
          field("pinholeLeft", "Pinhole - Left Eye"),
        ],
      },
      {
        title: "Previous Glass Prescription",
        fields: [
          field("previousDistanceRight", "Distance - Right Eye"),
          field("previousDistanceLeft", "Distance - Left Eye"),
          field("previousNearRight", "Near - Right Eye"),
          field("previousNearLeft", "Near - Left Eye"),
          field("typeOfGlass", "Type of Glass"),
        ],
      },
      {
        title: "Subjective Refraction",
        fields: [
          field("subjectiveDistanceRight", "Distance - Right Eye"),
          field("subjectiveDistanceLeft", "Distance - Left Eye"),
          field("subjectiveDistanceVision", "Distance Vision"),
          field("subjectiveNearRight", "Near - Right Eye"),
          field("subjectiveNearLeft", "Near - Left Eye"),
          field("subjectiveNearVision", "Near Vision"),
        ],
      },
      {
        title: "Orthoptic Evaluation - Sensory and Motor",
        fields: [
          field("stereopsis", "Stereopsis"),
          field("wfdtDistance", "WFDT - Distance"),
          field("wfdtNear", "WFDT - Near"),
          field("eomRight", "EOM - Right Eye"),
          field("eomLeft", "EOM - Left Eye"),
          field("coverTestDistance", "Cover Test - Distance"),
          field("coverTestNear", "Cover Test - Near"),
          field("maddoxHorizontalDistance", "Maddox Rod Horizontal - Distance"),
          field("maddoxHorizontalNear", "Maddox Rod Horizontal - Near"),
          field("maddoxVerticalDistance", "Maddox Rod Vertical - Distance"),
          field("maddoxVerticalNear", "Maddox Rod Vertical - Near"),
          field("pbct", "P.B.C.T."),
          field("acA", "Gradient AC/A"),
        ],
      },
      {
        title: "Accommodation and Vergence",
        fields: [
          field("npcSubjective", "NPC - Subjective"),
          field("npcObjective", "NPC - Objective"),
          field("npcPenlight", "NPC - Penlight / Red-Green"),
          field("npcComments", "NPC Qualitative Comments", "multiline"),
          field("npaRight", "NPA - Right Eye"),
          field("npaLeft", "NPA - Left Eye"),
          field("npaBoth", "NPA - Both Eyes"),
          field("aaRight", "AA - Right Eye"),
          field("aaLeft", "AA - Left Eye"),
          field("aaBoth", "AA - Both Eyes"),
          field("hofstetter", "Hofstetter's Minimum AA"),
          field("memRight", "MEM Retinoscopy - Right Eye"),
          field("memLeft", "MEM Retinoscopy - Left Eye"),
          field("nra", "NRA"),
          field("pra", "PRA"),
          field("nfvDistance", "NFV - Distance"),
          field("nfvNear", "NFV - Near"),
          field("pfvDistance", "PFV - Distance"),
          field("pfvNear", "PFV - Near"),
          field("vergenceComments", "Vergence Comments", "multiline"),
          field("vergenceFacility", "Vergence Facility (CPM)"),
          field(
            "accommodativeFacilityRight",
            "Accommodative Facility - Right Eye",
          ),
          field(
            "accommodativeFacilityLeft",
            "Accommodative Facility - Left Eye",
          ),
          field(
            "accommodativeFacilityBoth",
            "Accommodative Facility - Both Eyes",
          ),
          field("bvaFindings", "BVA Findings", "multiline"),
        ],
      },
      {
        title: "Prescription and Clinical Impression",
        fields: [
          field("finalRxRight", "Final Glass RX - Right Eye"),
          field("finalRxLeft", "Final Glass RX - Left Eye"),
          field("addRight", "ADD - Right Eye"),
          field("addLeft", "ADD - Left Eye"),
          field("prismRight", "Prism Prescription - Right Eye"),
          field("prismLeft", "Prism Prescription - Left Eye"),
          field("impression", "Impression", "multiline"),
          field("advice", "Advice", "multiline"),
          field("followup", "Follow-up", "multiline"),
        ],
      },
    ],
  },

  {
    id: "developmental",
    title: "Developmental Functional Vision Assessment",
    sections: [
      {
        title: "Assessment Information",
        fields: [
          field("assessmentDate", "Assessment Date", "date"),
          field("parentGuardian", "Parent / Guardian"),
          field("referringProfessional", "Referring Professional"),
          field("diagnosisConcern", "Diagnosis / Concern", "multiline"),
          field("reasonForReferral", "Reason for Referral", "multiline"),
          field("otherConcerns", "Other Concerns", "multiline"),
        ],
      },
      {
        title: "Clinical Observations",
        fields: [
          field("attention", "Attention and Concentration"),
          field("compliance", "Compliance"),
          field("communication", "Communication"),
          field("sensoryRegulation", "Sensory Regulation"),
          field("motorCoordination", "Motor Coordination"),
          field("eyeContact", "Eye Contact"),
          field("taskPersistence", "Task Persistence"),
          field("clinicalObservations", "Clinical Observations", "multiline"),
        ],
      },
      {
        title: "Visual Acuity and Ocular Health",
        fields: [
          field("distanceAcuityRight", "Distance Visual Acuity - OD"),
          field("distanceAcuityLeft", "Distance Visual Acuity - OS"),
          field("nearAcuity", "Near Visual Acuity"),
          field("refraction", "Refraction"),
          field("ocularHealth", "Ocular Health"),
          field("visionClarity", "Vision Clarity", "select", [
            "Age appropriate",
            "Reduced and requires correction",
            "May impact visual learning and performance",
          ]),
          field("acuityInterpretation", "Interpretation", "multiline"),
        ],
      },
      {
        title: "Binocular Vision Assessment",
        fields: [
          field("eyeAlignment", "Eye Alignment"),
          field("nearPointConvergence", "Near Point of Convergence"),
          field("fusionalVergence", "Fusional Vergence"),
          field("stereopsis", "Stereopsis"),
          field("accommodation", "Accommodation"),
          field("suppression", "Suppression"),
          field("binocularInterpretation", "Interpretation", "multiline"),
          field("clinicalSignificance", "Clinical Significance", "multiline"),
        ],
      },
      {
        title: "Ocular Motor Skills",
        fields: [
          field("fixation", "Fixation"),
          field("pursuits", "Pursuits"),
          field("saccades", "Saccades"),
          field("visualTracking", "Visual Tracking"),
          field("ocularMotorInterpretation", "Interpretation", "multiline"),
          field("ocularMotorImpact", "Functional Impact", "multiline"),
        ],
      },
      {
        title: "Developmental Eye Movement Test (DEM)",
        fields: [
          field("demVerticalTime", "Vertical Time"),
          field("demHorizontalTime", "Horizontal Time"),
          field("demRatio", "Ratio"),
          field("demErrors", "Errors"),
          field("demPercentile", "Percentile"),
          field("demInterpretation", "Interpretation", "multiline"),
          field("demFunctionalImpact", "Functional Impact", "multiline"),
        ],
      },
      {
        title: "Beery Visual-Motor Integration (VMI)",
        fields: [
          field("vmiScore", "Visual-Motor Integration - Standard Score"),
          field("vmiPercentile", "Visual-Motor Integration - Percentile"),
          field("visualPerceptionScore", "Visual Perception - Standard Score"),
          field("visualPerceptionPercentile", "Visual Perception - Percentile"),
          field(
            "motorCoordinationScore",
            "Motor Coordination - Standard Score",
          ),
          field(
            "motorCoordinationPercentile",
            "Motor Coordination - Percentile",
          ),
          field("vmiInterpretation", "Interpretation", "multiline"),
          field("vmiFunctionalImpact", "Functional Impact", "multiline"),
        ],
      },
      {
        title: "Test of Visual Perceptual Skills (TVPS-4)",
        fields: [
          field("visualDiscrimination", "Visual Discrimination"),
          field("visualMemory", "Visual Memory"),
          field("spatialRelationships", "Spatial Relationships"),
          field("formConstancy", "Form Constancy"),
          field("sequentialMemory", "Sequential Memory"),
          field("figureGround", "Figure Ground"),
          field("visualClosure", "Visual Closure"),
          field("visualPerceptualIndex", "Overall Visual Perceptual Index"),
          field("tvpsPercentile", "Percentile"),
          field("tvpsClassification", "Classification"),
          field("tvpsStrengths", "Strengths", "multiline"),
          field("tvpsDifficulties", "Areas of Difficulty", "multiline"),
          field("tvpsFunctionalImpact", "Functional Impact", "multiline"),
        ],
      },
      {
        title: "Primitive Reflex Assessment",
        fields: [
          field("atnr", "ATNR"),
          field("stnr", "STNR"),
          field("tlr", "TLR"),
          field("moroReflex", "Moro Reflex"),
          field("spinalGalant", "Spinal Galant"),
          field("otherReflex", "Other Reflex"),
          field("reflexInterpretation", "Interpretation", "multiline"),
          field("reflexImpact", "Potential Functional Impact", "multiline"),
        ],
      },
      {
        title: "Summary and Recommendations",
        fields: [
          field("areasOfStrength", "Areas of Strength", "multiline"),
          field(
            "areasRequiringSupport",
            "Areas Requiring Support",
            "multiline",
          ),
          field("functionalImpact", "Functional Impact", "multiline"),
          field("clinicalImpression", "Clinical Impression", "multiline"),
          field("visionTherapy", "Vision Therapy Recommendations", "multiline"),
          field("homeActivities", "Home Activities", "multiline"),
          field("schoolRecommendations", "School Recommendations", "multiline"),
          field(
            "multidisciplinarySupport",
            "Multidisciplinary Support",
            "multiline",
          ),
          field("therapyFrequency", "Therapy Frequency"),
          field("therapyDuration", "Therapy Duration"),
          field("expectedReview", "Expected Review"),
          field("therapyGoals", "Therapy Goals", "multiline"),
          field("clinicianSignature", "Clinician Signature"),
        ],
      },
    ],
  },

  {
    id: "paediatric-cvi",
    title: "Paediatric Vision Assessment (CVI)",
    sections: [
      {
        title: "Patient and Birth Information",
        fields: [
          field("dob", "Date of Birth", "date"),
          field("contactNumber", "Contact Number"),
          field("birthHistory", "Birth History", "multiline"),
          field("primaryDiagnosis", "Primary Diagnosis", "multiline"),
        ],
      },
      {
        title: "Basic Assessment",
        fields: [
          field("fixationLight", "Fixation to Light (Seconds)"),
          field("fixationFace", "Fixation to Face (Seconds)"),
          field("socialSmile", "Social Smile", "select", ["Present", "Absent"]),
          field("fixationObject", "Fixation to Object"),
          field("objectIllumination", "Object Illumination"),
          field("followingLight", "Following of Light", "select", [
            "Present",
            "Absent",
          ]),
          field("followingFace", "Following of Face", "select", [
            "Present",
            "Absent",
          ]),
          field("followingObject", "Following of Object", "select", [
            "Present",
            "Absent",
          ]),
          field("atypicalReflex", "Atypical Visual Reflex", "select", [
            "Present",
            "Absent",
          ]),
          field("pupilReaction", "Pupil Reaction", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("pupilComments", "Pupil Comments"),
          field("visualNeglect", "Visual Neglect", "select", [
            "Present",
            "Absent",
          ]),
          field("neglectQuadrant", "Neglect Quadrant"),
          field("contrastSensitivity", "Contrast Sensitivity"),
          field("reachDark", "Development of Reach - In Dark", "select", [
            "Yes",
            "No",
          ]),
          field(
            "reachAmbient",
            "Development of Reach - Ambient Light",
            "select",
            ["Yes", "No"],
          ),
          field("visualLatency", "Visual Latency (Seconds)"),
          field("basicPursuits", "NSUCO Pursuits"),
          field("basicSaccades", "NSUCO Saccades"),
          field("basicOcularComments", "Ocular Movement Comments", "multiline"),
          field("basicComments", "Basic Assessment Comments", "multiline"),
        ],
      },
      {
        title: "Intermediate Assessment",
        fields: [
          field("detectionAcuity", "Detection Visual Acuity with Beads / Ball"),
          field("heidiContrast", "Contrast Sensitivity (Heiding Heidi)"),
          field("intermediateStereopsis", "Stereopsis"),
          field("intermediateMem", "MEM Retinoscopy"),
          field("intermediatePursuits", "NSUCO Pursuits"),
          field("intermediateSaccades", "NSUCO Saccades"),
          field("leaMailboxHorizontal", "Lea Mailbox - Horizontal"),
          field("leaMailboxVertical", "Lea Mailbox - Vertical"),
          field("leaMailboxSlanting", "Lea Mailbox - Slanting"),
          field("leaPuzzle", "Lea Puzzle"),
          field("fixationMirror", "Fixation to Mirror"),
          field(
            "intermediateComments",
            "Intermediate Assessment Comments",
            "multiline",
          ),
        ],
      },
      {
        title: "Resolving Assessment",
        fields: [
          field("resolutionAcuity", "Resolution Acuity (Lea Paddle / Teller)"),
          field("nearAcuity", "Near Acuity"),
          field("resolvingMem", "MEM Retinoscopy"),
          field("resolvingStereopsis", "Stereopsis"),
          field("resolvingNeglect", "Visual Neglect", "select", [
            "Present",
            "Absent",
          ]),
          field("resolvingNeglectQuadrant", "Neglect Quadrant"),
          field("resolvingPursuits", "NSUCO Pursuits"),
          field("resolvingSaccades", "NSUCO Saccades"),
          field("leaRectangle", "Lea Rectangle"),
          field("discrimination", "Perceptual Skills - Discrimination"),
          field("formPerception", "Perceptual Skills - Form Perception"),
          field("visualClosure", "Perceptual Skills - Visual Closure"),
          field("visualSpatial", "Perceptual Skills - Visual Spatial"),
          field("figureGround", "Perceptual Skills - Figure Ground"),
          field(
            "visualSequentialMemory",
            "Visual Sequential Memory",
            "select",
            ["Absent", "Needs improvement", "Developed"],
          ),
          field("emotions", "Emotions", "select", [
            "Absent",
            "Needs improvement",
            "Developed",
          ]),
          field("copyingNumbers", "Copying Numbers", "select", [
            "Absent",
            "Needs improvement",
            "Developed",
          ]),
          field("readingSpeed", "Reading Speed"),
          field("gait", "Gait"),
          field(
            "resolvingComments",
            "Resolving Assessment Comments",
            "multiline",
          ),
        ],
      },
      {
        title: "Parent / Guardian Questionnaire - Basic",
        fields: [
          field("qBasic1", "Does the child look at light?", "select", [
            "Yes",
            "No",
          ]),
          field("qBasic2", "Does the child look at face?", "select", [
            "Yes",
            "No",
          ]),
          field("qBasic3", "Does the child look at object?", "select", [
            "Yes",
            "No",
          ]),
          field("qBasic4", "Can the child look at favourite toy?", "select", [
            "Yes",
            "No",
          ]),
          field("qBasic5", "Can the child reach favourite toy?", "select", [
            "Yes",
            "No",
          ]),
          field("qBasic6", "Can the child smile at Mother's face?", "select", [
            "Yes",
            "No",
          ]),
          field(
            "qBasic7",
            "Can the child react to threat / blink eyes?",
            "select",
            ["Yes", "No"],
          ),
          field("qBasic8", "Does the child prefer moving objects?", "select", [
            "Yes",
            "No",
          ]),
          field(
            "qBasic9",
            "Can the child respond to auditory command?",
            "select",
            ["Yes", "No"],
          ),
        ],
      },
      {
        title: "Parent / Guardian Questionnaire - Intermediate",
        fields: [
          field(
            "qIntermediate1",
            "Does the child pick up small objects of choice?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qIntermediate2",
            "Does the child eat from their plate and finish it?",
            "select",
            ["Yes", "No"],
          ),
          field("qIntermediate3", "Can the child thread beads?", "select", [
            "Yes",
            "No",
          ]),
          field(
            "qIntermediate4",
            "Does the child look at faces / make eye contact?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qIntermediate5",
            "Does the child prefer seeing moving objects?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qIntermediate6",
            "Does the child look at new objects?",
            "select",
            ["Yes", "No"],
          ),
        ],
      },
      {
        title: "Parent / Guardian Questionnaire - Resolving",
        fields: [
          field(
            "qResolving1",
            "Can the child read / copy from the blackboard?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qResolving2",
            "Can the child read / copy from a book?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qResolving3",
            "Can the child pick up toys / clothes from a pile?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qResolving4",
            "Does the child lose place while reading / writing?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qResolving5",
            "Can the child complete a jigsaw puzzle?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qResolving6",
            "Can the child walk stairs, jump and hop?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qResolving7",
            "Does the child stumble while walking?",
            "select",
            ["Yes", "No"],
          ),
          field("qResolving8", "Can the child catch / hit a ball?", "select", [
            "Yes",
            "No",
          ]),
          field(
            "qResolving9",
            "Does the child understand facial expressions?",
            "select",
            ["Yes", "No"],
          ),
          field(
            "qResolving10",
            "Can the child complete Match the Following?",
            "select",
            ["Yes", "No"],
          ),
          field("qResolving11", "Does the child make eye contact?", "select", [
            "Yes",
            "No",
          ]),
          field(
            "qResolving12",
            "Can the child do tracing activities?",
            "select",
            ["Yes", "No"],
          ),
        ],
      },
    ],
  },

  {
    id: "neuro-optometric",
    title: "Neuro-Optometric Rehabilitation Assessment",
    sections: [
      {
        title: "Patient and Medical History",
        fields: [
          field("dateOfAssessment", "Date of Assessment", "date"),
          field(
            "dateOfInjury",
            "Date of Stroke / Concussion / Brain Injury",
            "date",
          ),
          field("strokeLocation", "Stroke Location"),
          field("referringPhysician", "Referring Physician"),
          field("primaryComplaints", "Primary Complaints", "multiline"),
          field("medicalHistory", "Medical History", "multiline"),
          field("medications", "Medications", "multiline"),
          field(
            "priorVisualConditions",
            "Prior Visual Conditions",
            "multiline",
          ),
          field("functionalImpact", "Functional Impact", "multiline"),
        ],
      },
      {
        title: "Visual Acuity",
        fields: [
          field("distanceRight", "Distance - Right Eye"),
          field("distanceLeft", "Distance - Left Eye"),
          field("distanceBoth", "Distance - Both Eyes"),
          field("distanceNotation", "Distance Notation (Snellen / LogMAR)"),
          field("nearRight", "Near - Right Eye"),
          field("nearLeft", "Near - Left Eye"),
          field("nearBoth", "Near - Both Eyes"),
          field("nearNotation", "Near Notation (N / LEA)"),
          field("acuityObservations", "Observations", "multiline"),
        ],
      },
      {
        title: "Visual Fields",
        fields: [
          field("confrontation", "Confrontation", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("confrontationSpecify", "Confrontation - Specify"),
          field("automatedPerimetry", "Automated Perimetry", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("automatedSpecify", "Automated Perimetry - Specify"),
          field("goldmannPerimetry", "Goldmann Perimetry", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("goldmannSpecify", "Goldmann Perimetry - Specify"),
          field("visualFieldObservations", "Observations", "multiline"),
        ],
      },
      {
        title: "Ocular Motility and Alignment",
        fields: [
          field("coverTest", "Cover Test", "select", [
            "Orthophoria",
            "Esotropia",
            "Exotropia",
            "Other",
          ]),
          field("coverTestOther", "Cover Test - Other"),
          field("extraocularMovements", "Extraocular Movements", "select", [
            "Full",
            "Restricted",
          ]),
          field("extraocularSpecify", "Extraocular Movements - Specify"),
          field("saccades", "Saccades", "select", [
            "Normal",
            "Slow",
            "Inaccurate",
          ]),
          field("saccadesSpecify", "Saccades - Specify"),
          field("pursuits", "Pursuits", "select", [
            "Normal",
            "Jerky",
            "Limited",
          ]),
          field("pursuitsSpecify", "Pursuits - Specify"),
          field("motilityObservations", "Observations", "multiline"),
        ],
      },
      {
        title: "Binocular Vision",
        fields: [
          field("npc", "Near Point of Convergence (cm)"),
          field("npcStatus", "NPC Status", "select", ["Normal", "Reduced"]),
          field("worthFourDot", "Worth 4-Dot", "select", [
            "Fusion",
            "Suppression",
            "Diplopia",
          ]),
          field("stereopsis", "Stereopsis (Arc Seconds)"),
          field("stereopsisStatus", "Stereopsis Status", "select", [
            "Normal",
            "Reduced",
          ]),
          field("vergenceConvergence", "Vergence Amplitudes - Convergence"),
          field("vergenceDivergence", "Vergence Amplitudes - Divergence"),
          field("binocularObservations", "Observations", "multiline"),
        ],
      },
      {
        title: "Contrast and Color Vision",
        fields: [
          field("pelliRobson", "Pelli-Robson Score"),
          field("contrastStatus", "Contrast Sensitivity", "select", [
            "Normal",
            "Reduced",
          ]),
          field("contrastObservations", "Contrast Observations", "multiline"),
          field("ishihara", "Ishihara", "select", ["Normal", "Abnormal"]),
          field("ishiharaSpecify", "Ishihara - Specify"),
          field("colorObservations", "Color Vision Observations", "multiline"),
        ],
      },
      {
        title: "Visual Perceptual and Cognitive Function",
        fields: [
          field("lineBisection", "Line Bisection", "select", [
            "Normal",
            "Neglect",
          ]),
          field("lineBisectionSpecify", "Line Bisection - Specify"),
          field("overlappingFigure", "Overlapping Figure", "select", [
            "Normal",
            "Neglect",
          ]),
          field("overlappingSpecify", "Overlapping Figure - Specify"),
          field("letterCancellation", "Letter Cancellation Test", "select", [
            "Normal",
            "Neglect",
          ]),
          field("letterCancellationSpecify", "Letter Cancellation - Specify"),
          field("bellsTest", "Bells Test", "select", ["Normal", "Neglect"]),
          field("bellsSpecify", "Bells Test - Specify"),
          field("clockDrawing", "Clock Drawing", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("clockSpecify", "Clock Drawing - Specify"),
          field("vospDtvp", "VOSP / DTVP Results", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("vospSpecify", "VOSP / DTVP - Specify"),
          field("perceptualObservations", "Observations", "multiline"),
        ],
      },
      {
        title: "Reading and Visual Scanning",
        fields: [
          field("pepperSpeed", "Pepper Reading Test - Speed"),
          field("pepperAccuracy", "Pepper Reading Test - Accuracy"),
          field("pepperStatus", "Pepper Reading Test", "select", [
            "Normal",
            "Impaired",
          ]),
          field("kingDevickTime", "King-Devick Test - Time"),
          field("kingDevickErrors", "King-Devick Test - Errors"),
          field("kingDevickStatus", "King-Devick Test", "select", [
            "Normal",
            "Impaired",
          ]),
          field("readingObservations", "Observations", "multiline"),
        ],
      },
      {
        title: "Oculomotor and Functional Vision",
        fields: [
          field("visagraph", "Visagraph / Eye-Trac", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("visagraphSpecify", "Visagraph - Specify"),
          field(
            "oculomotorObservations",
            "Oculomotor Observations",
            "multiline",
          ),
          field("adlQuestionnaire", "ADL Questionnaire", "select", [
            "Independent",
            "Impaired",
          ]),
          field("adlSpecify", "ADL - Specify"),
          field("lowVisionTasks", "Low Vision Tasks", "select", [
            "Normal",
            "Impaired",
          ]),
          field("lowVisionSpecify", "Low Vision Tasks - Specify"),
          field("bivssScore", "BIVSS Checklist Score"),
        ],
      },
      {
        title: "Pupillary, Imaging and Other Findings",
        fields: [
          field("pupillaryReflex", "Pupillary Reflex", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("pupillarySpecify", "Pupillary Reflex - Specify"),
          field("anteriorSegment", "Anterior Segment", "select", [
            "Normal",
            "Abnormal",
          ]),
          field("anteriorSpecify", "Anterior Segment - Specify"),
          field("segmentObservations", "Observations", "multiline"),
          field("ctMriFindings", "CT / MRI Findings", "multiline"),
          field(
            "imagingObservations",
            "Neuroimaging Observations",
            "multiline",
          ),
          field("dynamicGaitIndex", "Dynamic Gait Index"),
          field("dizzinessHandicap", "Dizziness Handicap Inventory"),
          field("additionalNotes", "Additional Notes", "multiline"),
          field("patientObservations", "Patient Observations", "multiline"),
          field("otherFindings", "Other Relevant Findings", "multiline"),
          field("clinicianSignature", "Clinician Signature"),
        ],
      },
    ],
  },

  {
    id: "sports-vision",
    title: "Sports Vision Assessment",
    sections: [
      {
        title: "Patient / Athlete Information",
        fields: [
          field("assessmentDate", "Date of Assessment", "date"),
          field("parentGuardian", "Parent / Guardian"),
          field("mobileNumber", "Mobile Number"),
          field("email", "Email"),
          field("occupation", "Occupation / Student Status"),
          field("sport", "Sport Played"),
          field("position", "Position / Event"),
          field("competitionLevel", "Competition Level", "select", [
            "Recreational",
            "School",
            "District",
            "State",
            "National",
            "Professional",
          ]),
          field("coachAcademy", "Coach / Academy"),
          field("dominantEye", "Dominant Eye", "select", [
            "Right",
            "Left",
            "Unsure",
          ]),
          field("dominantHand", "Dominant Hand", "select", [
            "Right",
            "Left",
            "Mixed",
          ]),
          field("dominantFoot", "Dominant Foot", "select", [
            "Right",
            "Left",
            "Unsure",
          ]),
          field("sportCorrection", "Correction During Sport", "select", [
            "No",
            "Glasses",
            "Contact lenses",
            "Sports goggles",
          ]),
          field("protectiveEyewear", "Protective Eyewear", "select", [
            "No",
            "Yes",
          ]),
          field("backupCorrection", "Backup Correction Carried", "select", [
            "Yes",
            "No",
          ]),
        ],
      },
      {
        title: "Case History / Background",
        fields: [
          field("chiefConcern", "Chief Concern / Main Goal", "multiline"),
          field(
            "consultationReason",
            "Reason for Sports Vision Consultation",
            "multiline",
          ),
          field(
            "visualSymptoms",
            "Visual Symptoms During Play / Training",
            "multiline",
          ),
          field(
            "performanceConcerns",
            "Performance Concerns Linked to Vision",
            "multiline",
          ),
          field("previousEyeExam", "Previous Eye Examination", "multiline"),
          field(
            "injuryHistory",
            "Eye Injury / Concussion / Surgery History",
            "multiline",
          ),
          field(
            "squintHistory",
            "Squint / Lazy Eye / Headaches / Migraine / Dizziness History",
            "multiline",
          ),
          field(
            "currentPrescription",
            "Current Spectacle / Contact Lens Prescription",
            "multiline",
          ),
          field(
            "trainingLoad",
            "Training Load / Match Frequency / Conditioning",
            "multiline",
          ),
          field(
            "screenTime",
            "Screen Time / Academics / Near Work Demands",
            "multiline",
          ),
          field(
            "symptomChecklist",
            "Other Symptoms / Difficulties",
            "multiline",
          ),
        ],
      },
      {
        title: "Sports Vision Evaluation",
        fields: [
          field("distanceAcuity", "Distance Visual Acuity"),
          field("nearAcuity", "Near Visual Acuity"),
          field("contrastSensitivity", "Contrast Sensitivity"),
          field("colorVision", "Color Vision"),
          field("fixation", "Static and Dynamic Fixation"),
          field("pursuits", "Pursuits / Tracking"),
          field("saccades", "Saccades"),
          field("accommodation", "Accommodation Amplitude / Facility"),
          field("vergence", "Vergence Range BI / BO"),
          field("eyeTeaming", "Eye Teaming / Convergence"),
          field("focusingFlexibility", "Focusing Flexibility"),
          field("depthPerception", "Depth Perception / Stereopsis"),
          field(
            "peripheralAwareness",
            "Peripheral Awareness / Visual Field Attention",
          ),
          field("coordination", "Eye-Hand-Body Coordination"),
          field("reactionTime", "Reaction Time"),
          field(
            "perceptionSpan",
            "Perception Span / Visual Processing / Multiple Object Tracking",
          ),
          field("tvpsMemory", "TVPS Visual Memory / Visualisation"),
          field("brockPrimary", "Brock String - Primary Gaze"),
          field("brockSports", "Brock String - Sports Specific Gaze"),
          field("brockReady", "Brock String - Ready Stance"),
          field("readyFixation", "Ready Stance - Fixation Loss"),
          field("readyJerkiness", "Ready Stance - Jerkiness"),
          field("readyHeadMovement", "Ready Stance - Head Movement"),
          field("readyDiscomfort", "Ready Stance - Discomfort"),
          field("readySymptoms", "Ready Stance - Symptoms"),
          field("readyOther", "Ready Stance - Other"),
        ],
      },
      {
        title: "Detailed Observation and Interpretation",
        fields: [
          field(
            "readyStance",
            "Ready Stance / Posture / Head Position",
            "multiline",
          ),
          field(
            "trackingQuality",
            "Tracking Quality and Steadiness",
            "multiline",
          ),
          field(
            "coordinationTiming",
            "Coordination / Timing / Anticipation",
            "multiline",
          ),
          field("visualStrengths", "Visual Strengths", "multiline"),
          field(
            "improvementAreas",
            "Opportunities for Improvement",
            "multiline",
          ),
          field(
            "sportSpecificTask",
            "Sport-Specific Task Observed",
            "multiline",
          ),
          field(
            "functionalChallenge",
            "Functional Visual Challenge",
            "multiline",
          ),
          field(
            "coachNotes",
            "Notes from Coach / Parent / Athlete",
            "multiline",
          ),
        ],
      },
      {
        title: "Summary / Clinical Impression",
        fields: [
          field("eyeHealth", "Eye Health / Red Flags"),
          field("acuityContrast", "Visual Acuity / Contrast Sensitivity"),
          field("eyeMovements", "Eye Movements"),
          field("eyeTeamingSummary", "Eye Teaming / Vergence"),
          field("focusingSummary", "Eye Focusing / Accommodation"),
          field("depthSummary", "Depth Perception"),
          field("peripheralSummary", "Peripheral Awareness"),
          field("coordinationSummary", "Eye-Hand-Body Coordination"),
          field("reactionSummary", "Reaction Time / Processing Speed"),
          field("memorySummary", "Visual Memory / Visualisation"),
          field("keyFindings", "Key Findings", "multiline"),
          field("clinicalImpression", "Clinical Impression", "multiline"),
        ],
      },
      {
        title: "Management / Plan",
        fields: [
          field(
            "visionTherapyRecommended",
            "Vision Therapy Recommended",
            "select",
            ["Yes", "No", "Consider after review"],
          ),
          field(
            "homeActivities",
            "Home-Based Activities / Drills",
            "multiline",
          ),
          field(
            "sportsTraining",
            "In-Clinic Sports Vision Training Plan",
            "multiline",
          ),
          field("frequencyDuration", "Frequency and Duration"),
          field(
            "eyewearAdvice",
            "Spectacle / Contact Lens / Sports Eyewear Advice",
            "multiline",
          ),
          field("referral", "Referral Required", "multiline"),
          field("followUp", "Follow-up Date / Review Frequency"),
          field("clinicianName", "Clinician Name"),
          field("clinicianSignature", "Clinician Signature"),
          field("athleteAcknowledgement", "Athlete / Parent Acknowledgement"),
          field("nextAppointment", "Next Appointment", "date"),
          field(
            "additionalPrecautions",
            "Additional Notes / Precautions / Return-to-Play Considerations",
            "multiline",
          ),
        ],
      },
    ],
  },
];

// --------------------------------------------------
// Status configuration
// --------------------------------------------------

const STATUS_CONFIG = {
  Completed: {
    color: "success",
  },
  Pending: {
    color: "warning",
  },
  Draft: {
    color: "default",
  },
};


// --------------------------------------------------
// Clinical table layouts transcribed from the supplied
// FineVision assessment documents.
// --------------------------------------------------

const FORM_TABLES = {
  orthoptic: {
    Vision: {
      title: "Vision",
      columns: ["Measure", "Right Eye", "Left Eye"],
      rows: [
        { label: "Unaided", fields: ["unaidedRight", "unaidedLeft"] },
        { label: "Aided", fields: ["aidedRight", "aidedLeft"] },
        { label: "Pinhole", fields: ["pinholeRight", "pinholeLeft"] },
      ],
    },
    "Previous Glass Prescription": {
      title: "Previous Glass Prescription",
      columns: ["Measure", "Right Eye", "Left Eye"],
      rows: [
        { label: "Distance", fields: ["previousDistanceRight", "previousDistanceLeft"] },
        { label: "Near", fields: ["previousNearRight", "previousNearLeft"] },
        { label: "Type of Glass", fields: ["typeOfGlass"] },
      ],
    },
    "Subjective Refraction": {
      title: "Subjective Refraction",
      columns: ["Measure", "Right Eye", "Left Eye", "Vision"],
      rows: [
        { label: "Distance", fields: ["subjectiveDistanceRight", "subjectiveDistanceLeft", "subjectiveDistanceVision"] },
        { label: "Near", fields: ["subjectiveNearRight", "subjectiveNearLeft", "subjectiveNearVision"] },
      ],
    },
    "Accommodation and Vergence": {
      title: "Fusional Vergence Amplitudes",
      columns: ["Type", "Distance", "Near"],
      rows: [
        { label: "NFV", fields: ["nfvDistance", "nfvNear"] },
        { label: "PFV", fields: ["pfvDistance", "pfvNear"] },
      ],
    },
  },
  developmental: {
    "Visual Acuity and Ocular Health": {
      title: "Visual Acuity & Ocular Health",
      columns: ["Test", "Result"],
      rows: [
        { label: "Distance Visual Acuity - OD", fields: ["distanceAcuityRight"] },
        { label: "Distance Visual Acuity - OS", fields: ["distanceAcuityLeft"] },
        { label: "Near Visual Acuity", fields: ["nearAcuity"] },
        { label: "Refraction", fields: ["refraction"] },
        { label: "Ocular Health", fields: ["ocularHealth"] },
      ],
    },
    "Binocular Vision Assessment": {
      title: "Binocular Vision Assessment",
      columns: ["Skill", "Result", "Expected"],
      rows: [
        { label: "Eye Alignment", fields: ["eyeAlignment", "eyeAlignmentExpected"] },
        { label: "Near Point of Convergence", fields: ["nearPointConvergence", "nearPointConvergenceExpected"] },
        { label: "Fusional Vergence", fields: ["fusionalVergence", "fusionalVergenceExpected"] },
        { label: "Stereopsis", fields: ["stereopsis", "stereopsisExpected"] },
        { label: "Accommodation", fields: ["accommodation", "accommodationExpected"] },
        { label: "Suppression", fields: ["suppression", "suppressionExpected"] },
      ],
    },
    "Ocular Motor Skills": {
      title: "Ocular Motor Skills",
      columns: ["Skill", "Observation"],
      rows: [
        { label: "Fixation", fields: ["fixation"] },
        { label: "Pursuits", fields: ["pursuits"] },
        { label: "Saccades", fields: ["saccades"] },
        { label: "Visual Tracking", fields: ["visualTracking"] },
      ],
    },
    "Developmental Eye Movement Test (DEM)": {
      title: "Developmental Eye Movement Test (DEM)",
      columns: ["Measure", "Score", "Percentile"],
      rows: [
        { label: "Vertical Time", fields: ["demVerticalTime", "demVerticalPercentile"] },
        { label: "Horizontal Time", fields: ["demHorizontalTime", "demPercentile"] },
        { label: "Ratio", fields: ["demRatio"] },
        { label: "Errors", fields: ["demErrors"] },
      ],
    },
    "Beery Visual-Motor Integration (VMI)": {
      title: "Beery Visual-Motor Integration (VMI)",
      columns: ["Subtest", "Standard Score", "Percentile"],
      rows: [
        { label: "Visual-Motor Integration", fields: ["vmiScore", "vmiPercentile"] },
        { label: "Visual Perception", fields: ["visualPerceptionScore", "visualPerceptionPercentile"] },
        { label: "Motor Coordination", fields: ["motorCoordinationScore", "motorCoordinationPercentile"] },
      ],
    },
    "Test of Visual Perceptual Skills (TVPS-4)": {
      title: "Test of Visual Perceptual Skills (TVPS-4)",
      columns: ["Subtest", "Scaled Score", "Description"],
      rows: [
        { label: "Visual Discrimination", fields: ["visualDiscrimination", "visualDiscriminationDescription"] },
        { label: "Visual Memory", fields: ["visualMemory", "visualMemoryDescription"] },
        { label: "Spatial Relationships", fields: ["spatialRelationships", "spatialRelationshipsDescription"] },
        { label: "Form Constancy", fields: ["formConstancy", "formConstancyDescription"] },
        { label: "Sequential Memory", fields: ["sequentialMemory", "sequentialMemoryDescription"] },
        { label: "Figure Ground", fields: ["figureGround", "figureGroundDescription"] },
        { label: "Visual Closure", fields: ["visualClosure", "visualClosureDescription"] },
      ],
    },
    "Primitive Reflex Assessment": {
      title: "Primitive Reflex Assessment",
      columns: ["Reflex", "Status"],
      rows: [
        { label: "ATNR", fields: ["atnr"] },
        { label: "STNR", fields: ["stnr"] },
        { label: "TLR", fields: ["tlr"] },
        { label: "Moro Reflex", fields: ["moroReflex"] },
        { label: "Spinal Galant", fields: ["spinalGalant"] },
        { label: "Other", fields: ["otherReflex"] },
      ],
    },
  },
  "paediatric-cvi": {
    "Basic Assessment": {
      title: "Ocular Movements (NSUCO)",
      columns: ["Test", "Score / Observation"],
      rows: [
        { label: "Pursuits", fields: ["basicPursuits"] },
        { label: "Saccades", fields: ["basicSaccades"] },
      ],
    },
    "Intermediate Assessment": {
      title: "Ocular Movements (NSUCO)",
      columns: ["Test", "Score / Observation"],
      rows: [
        { label: "Pursuits", fields: ["intermediatePursuits"] },
        { label: "Saccades", fields: ["intermediateSaccades"] },
      ],
    },
    "Resolving Assessment": {
      title: "Ocular Movements (NSUCO)",
      columns: ["Test", "Score / Observation"],
      rows: [
        { label: "Pursuits", fields: ["resolvingPursuits"] },
        { label: "Saccades", fields: ["resolvingSaccades"] },
      ],
    },
  },
  "neuro-optometric": {
    "Visual Acuity": {
      title: "Visual Acuity",
      columns: ["Distance / Near", "Right Eye", "Left Eye", "Both Eyes"],
      rows: [
        { label: "Distance", fields: ["distanceRight", "distanceLeft", "distanceBoth"] },
        { label: "Near", fields: ["nearRight", "nearLeft", "nearBoth"] },
      ],
    },
    "Reading and Visual Scanning": {
      title: "Reading and Visual Scanning",
      columns: ["Test", "Time / Speed", "Accuracy / Errors", "Status"],
      rows: [
        { label: "Pepper Reading Test", fields: ["pepperSpeed", "pepperAccuracy", "pepperStatus"] },
        { label: "King-Devick Test", fields: ["kingDevickTime", "kingDevickErrors", "kingDevickStatus"] },
      ],
    },
  },
  "sports-vision": {
    "Sports Vision Evaluation": {
      title: "Sports Vision Evaluation",
      columns: ["Test / Domain", "Method / Tool", "Findings / Score", "Clinical Notes"],
      rows: [
        { label: "Distance Visual Acuity", fields: ["distanceAcuity", "distanceAcuityMethod", "distanceAcuityNotes"] },
        { label: "Near Visual Acuity", fields: ["nearAcuity", "nearAcuityMethod", "nearAcuityNotes"] },
        { label: "Contrast Sensitivity", fields: ["contrastSensitivity", "contrastMethod", "contrastNotes"] },
        { label: "Color Vision", fields: ["colorVision", "colorVisionMethod", "colorVisionNotes"] },
        { label: "Static and Dynamic Fixation", fields: ["fixation", "fixationMethod", "fixationNotes"] },
        { label: "Pursuits / Tracking", fields: ["pursuits", "pursuitsMethod", "pursuitsNotes"] },
        { label: "Saccades", fields: ["saccades", "saccadesMethod", "saccadesNotes"] },
        { label: "Accommodation Amplitude / Facility", fields: ["accommodation", "accommodationMethod", "accommodationNotes"] },
        { label: "Vergence Range BI / BO", fields: ["vergence", "vergenceMethod", "vergenceNotes"] },
        { label: "Eye Teaming / Convergence", fields: ["eyeTeaming", "eyeTeamingMethod", "eyeTeamingNotes"] },
        { label: "Focusing Flexibility", fields: ["focusingFlexibility", "focusingMethod", "focusingNotes"] },
        { label: "Depth Perception / Stereopsis", fields: ["depthPerception", "depthMethod", "depthNotes"] },
        { label: "Peripheral Awareness", fields: ["peripheralAwareness", "peripheralMethod", "peripheralNotes"] },
        { label: "Eye-Hand-Body Coordination", fields: ["coordination", "coordinationMethod", "coordinationNotes"] },
        { label: "Reaction Time", fields: ["reactionTime", "reactionMethod", "reactionNotes"] },
        { label: "Perception Span / Multiple Object Tracking", fields: ["perceptionSpan", "perceptionMethod", "perceptionNotes"] },
      ],
    },
    "Detailed Observation and Interpretation": {
      title: "Detailed Observation and Interpretation",
      columns: ["Observation Area", "Clinical Observation", "Sport-Specific Relevance"],
      rows: [
        { label: "Ready Stance / Posture / Head Position", fields: ["readyStance", "readyStanceRelevance"] },
        { label: "Tracking Quality and Steadiness", fields: ["trackingQuality", "trackingRelevance"] },
        { label: "Coordination / Timing / Anticipation", fields: ["coordinationTiming", "coordinationRelevance"] },
        { label: "Visual Strengths", fields: ["visualStrengths", "visualStrengthsRelevance"] },
        { label: "Opportunities for Improvement", fields: ["improvementAreas", "improvementRelevance"] },
      ],
    },
    "Summary / Clinical Impression": {
      title: "Summary / Clinical Impression",
      columns: ["Domain", "Adequate", "Needs Improvement", "Clinically Significant"],
      rows: [
        { label: "Eye Health / Red Flags", fields: ["eyeHealth", "eyeHealthNeedsImprovement", "eyeHealthSignificant"] },
        { label: "Visual Acuity / Contrast Sensitivity", fields: ["acuityContrast", "acuityContrastNeedsImprovement", "acuityContrastSignificant"] },
        { label: "Eye Movements", fields: ["eyeMovements", "eyeMovementsNeedsImprovement", "eyeMovementsSignificant"] },
        { label: "Eye Teaming / Vergence", fields: ["eyeTeamingSummary", "eyeTeamingNeedsImprovement", "eyeTeamingSignificant"] },
        { label: "Eye Focusing / Accommodation", fields: ["focusingSummary", "focusingNeedsImprovement", "focusingSignificant"] },
        { label: "Depth Perception", fields: ["depthSummary", "depthNeedsImprovement", "depthSignificant"] },
      ],
    },
  },
};

// --------------------------------------------------
// Form Dialog
// --------------------------------------------------

function AssessmentFormDialog({
  open,
  onClose,
  form,
  patientRecord,
  initialValues,
  onSave,
}) {
  const [values, setValues] = useState(initialValues || {});
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  React.useEffect(() => {
    if (open) {
      setValues(initialValues || {});
      setCurrentSectionIndex(0);
    }
  }, [open, form?.id]);

  React.useEffect(() => {
    if (open) setValues(initialValues || {});
  }, [initialValues, open]);

  const handleChange = (name, value) => {
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSave = (status) => onSave(values, status);

  if (!form) return null;

  const totalSections = form.sections.length;
  const currentSection = form.sections[currentSectionIndex];
  const isFirstSection = currentSectionIndex === 0;
  const isLastSection = currentSectionIndex === totalSections - 1;
  const progress = ((currentSectionIndex + 1) / totalSections) * 100;
  const sectionTable = FORM_TABLES[form.id]?.[currentSection.title];
  const tableFieldNames = new Set(
    sectionTable?.rows.flatMap((row) => row.fields) || [],
  );
  const remainingFields = currentSection.fields.filter(
    (item) => !tableFieldNames.has(item.name),
  );
  const fieldByName = Object.fromEntries(
    currentSection.fields.map((item) => [item.name, item]),
  );

  const renderTableInput = (fieldName) => {
    const item = fieldByName[fieldName];
    if (!item) {
      return (
        <TextField
          fullWidth
          size="small"
          value={values[fieldName] ?? ""}
          onChange={(event) => handleChange(fieldName, event.target.value)}
        />
      );
    }

    return (
      <TextField
        fullWidth
        size="small"
        select={item.type === "select"}
        value={values[item.name] ?? ""}
        onChange={(event) => handleChange(item.name, event.target.value)}
        placeholder={item.label}
        aria-label={item.label}
        sx={{ minWidth: 110 }}
      >
        {item.type === "select" &&
          item.options.map((option) => (
            <MenuItem key={option} value={option}>{option}</MenuItem>
          ))}
      </TextField>
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      PaperProps={{
        sx: {
          width: "100%",
          maxWidth: 900,
          height: "92vh",
          maxHeight: 900,
          borderRadius: 2,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          px: 3,
          py: 2,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography fontWeight={700} fontSize={18}>{form.title}</Typography>
          <Typography color="text.secondary" fontSize={12}>
            {patientRecord?.patientName || "—"} | ID: {patientRecord?.patientId || patientRecord?.srNo || "—"}
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small" aria-label="Close form"><Close /></IconButton>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ px: { xs: 2, sm: 3 }, py: 3, backgroundColor: "grey.50" }}>
        <Box sx={{ width: "100%", maxWidth: 1440, mx: "auto" }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ height: 6, borderRadius: 10, mb: 2.5 }}
          />

          <Paper
            variant="outlined"
            sx={{
              p: 1.25,
              mb: 2.5,
              borderRadius: 2,
              boxShadow: "none",
              overflow: "hidden",
            }}
          >
            <Typography fontWeight={700} fontSize={14} sx={{ px: 0.75, pb: 1 }}>
              Form Sections
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 1,
                overflowX: "auto",
                pb: 0.75,
                scrollbarWidth: "thin",
                "&::-webkit-scrollbar": { height: 6 },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "action.disabled",
                  borderRadius: 10,
                },
              }}
            >
              {form.sections.map((section, index) => (
                <Button
                  key={section.title}
                  onClick={() => setCurrentSectionIndex(index)}
                  variant={index === currentSectionIndex ? "contained" : "text"}
                  color={index === currentSectionIndex ? "primary" : "inherit"}
                  aria-current={index === currentSectionIndex ? "step" : undefined}
                  sx={{
                    flex: "0 0 auto",
                    minWidth: "max-content",
                    minHeight: 44,
                    px: 2,
                    borderRadius: 1.5,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  {section.title}
                </Button>
              ))}
            </Box>
          </Paper>

          <Paper
            key={currentSection.title}
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 2,
              boxShadow: "none",
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                mb: 2.5,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography fontWeight={700} color="primary.main" fontSize={18}>
                  {currentSectionIndex + 1}. {currentSection.title}
                </Typography>
              </Box>
              <Chip size="small" label={`${currentSectionIndex + 1} / ${totalSections}`} />
            </Box>

            {sectionTable && (
              <TableContainer
                component={Paper}
                variant="outlined"
                sx={{ mb: 3, borderRadius: 1.5, boxShadow: "none" }}
              >
                <Box sx={{ px: 2, py: 1.25, borderBottom: 1, borderColor: "divider" }}>
                  <Typography fontWeight={700} fontSize={14}>
                    {sectionTable.title}
                  </Typography>
                </Box>
                <Table size="small" sx={{ minWidth: 560 }}>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "action.hover" }}>
                      <TableCell sx={{ fontWeight: 700, minWidth: 150 }}>
                        {sectionTable.columns[0]}
                      </TableCell>
                      {sectionTable.columns.slice(1).map((column) => (
                        <TableCell key={column} sx={{ fontWeight: 700, minWidth: 150 }}>
                          {column}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {sectionTable.rows.map((row) => (
                      <TableRow key={row.label} hover>
                        <TableCell sx={{ fontWeight: 600, verticalAlign: "middle" }}>
                          {row.label}
                        </TableCell>
                        {Array.from(
                          { length: sectionTable.columns.length - 1 },
                          (_, index) => (
                            <TableCell key={`${row.label}-${index}`} sx={{ minWidth: 150 }}>
                              {row.fields[index]
                                ? renderTableInput(row.fields[index])
                                : <Box sx={{ minHeight: 40 }} />}
                            </TableCell>
                          ),
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2.25,
                alignItems: "stretch",
              }}
            >
              {remainingFields.map((item) => (
                <Box key={item.name} sx={{ width: "100%", minWidth: 0 }}>
                  {item.type === "date" ? (
                    <DatePicker
                      label={item.label}
                      format="dd-MM-yyyy"
                      value={
                        values[item.name]
                          ? new Date(`${values[item.name]}T00:00:00`)
                          : null
                      }
                      onChange={(date) => {
                        const formattedDate = date && !Number.isNaN(date.getTime())
                          ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
                          : "";
                        handleChange(item.name, formattedDate);
                      }}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          size: "medium",
                          placeholder: "dd-mm-yyyy",
                          sx: {
                            "& .MuiInputBase-root": {
                              backgroundColor: "background.paper",
                            },
                          },
                        },
                      }}
                    />
                  ) : (
                    <TextField
                      fullWidth
                      size="medium"
                      select={item.type === "select"}
                      label={item.label}
                      multiline={item.type === "multiline"}
                      minRows={item.type === "multiline" ? 3 : undefined}
                      value={values[item.name] ?? ""}
                      onChange={(event) => handleChange(item.name, event.target.value)}
                      SelectProps={item.type === "select" ? {
                        MenuProps: { PaperProps: { sx: { maxHeight: 280 } } },
                      } : undefined}
                      sx={{
                        "& .MuiInputBase-root": { backgroundColor: "background.paper" },
                        "& .MuiInputLabel-root": { maxWidth: "calc(100% - 28px)" },
                      }}
                    >
                      {item.type === "select" && item.options.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </TextField>
                  )}
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ px: 3, py: 1.75, gap: 1, flexWrap: "wrap" }}>
        <Button onClick={onClose} color="inherit">Cancel</Button>
        <Box sx={{ flex: 1 }} />
        <Button
          variant="outlined"
          startIcon={<SaveOutlined />}
          onClick={() => handleSave("Draft")}
        >
          Save Draft
        </Button>
        <Button
          variant="outlined"
          disabled={isFirstSection}
          onClick={() => setCurrentSectionIndex((index) => Math.max(0, index - 1))}
        >
          Previous
        </Button>
        {!isLastSection ? (
          <Button
            variant="contained"
            onClick={() => setCurrentSectionIndex((index) => Math.min(totalSections - 1, index + 1))}
          >
            Next
          </Button>
        ) : (
          <Button
            variant="contained"
            startIcon={<SaveOutlined />}
            onClick={() => handleSave("Completed")}
          >
            Mark Completed
          </Button>
        )}
      </DialogActions>
    </Dialog>
    </LocalizationProvider>
  );
}

// --------------------------------------------------
// Main Forms Component
// --------------------------------------------------

export default function Forms({ patientRecord }) {
  const patientKey = String(
    patientRecord?.srNo || patientRecord?.patientId || "unknown",
  );

  const [savedForms, setSavedForms] = useState({});
  const [selectedFormId, setSelectedFormId] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const selectedForm = FORMS_CONFIG.find((form) => form.id === selectedFormId);

  const patientForms = savedForms[patientKey] || {};

  const getPatientInitialValues = () => ({
    patientName: patientRecord?.patientName || "",
    patientId: patientRecord?.patientId || patientRecord?.srNo || "",
    age: patientRecord?.age ?? "",
    gender: patientRecord?.gender || "",
    dob: patientRecord?.dob || patientRecord?.dateOfBirth || "",
  });

  const handleEditForm = (form) => {
    setSelectedFormId(form.id);
    setDialogOpen(true);
  };

  const handleSaveForm = (values, status) => {
    const now = new Date().toISOString();

    setSavedForms((previous) => ({
      ...previous,
      [patientKey]: {
        ...(previous[patientKey] || {}),
        [selectedFormId]: {
          values: {
            ...values,
          },
          status,
          filledDate: now,
        },
      },
    }));

    setDialogOpen(false);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-GB");
  };

  return (
    <Box>
      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          borderRadius: 2,
          boxShadow: "none",
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "action.selected",
              }}
            >
              <TableCell>
                <Typography fontWeight={700}>Form Name</Typography>
              </TableCell>

              <TableCell>
                <Typography fontWeight={700}>Filled Date</Typography>
              </TableCell>

              <TableCell>
                <Typography fontWeight={700}>Form Status</Typography>
              </TableCell>

              <TableCell align="center">
                <Typography fontWeight={700}>Action</Typography>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {FORMS_CONFIG.map((form) => {
              const savedForm = patientForms[form.id];

              const status = savedForm?.status || "Pending";

              const statusConfig =
                STATUS_CONFIG[status] || STATUS_CONFIG.Pending;

              return (
                <TableRow key={form.id} hover>
                  <TableCell>
                    <Typography fontWeight={600} fontSize={14}>
                      {form.title}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontSize={14} color="text.secondary">
                      {formatDate(savedForm?.filledDate)}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={status}
                      color={statusConfig.color}
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<EditOutlined />}
                      onClick={() => handleEditForm(form)}
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <AssessmentFormDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        form={selectedForm}
        patientRecord={patientRecord}
        initialValues={
          selectedFormId
            ? patientForms[selectedFormId]?.values || getPatientInitialValues()
            : getPatientInitialValues()
        }
        onSave={handleSaveForm}
      />
    </Box>
  );
}
