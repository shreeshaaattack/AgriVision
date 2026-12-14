import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Upload, 
  Camera, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Filter, 
  Info, 
  Sparkles,
  ChevronRight,
  ExternalLink,
  RefreshCw,
  FileText
} from 'lucide-react';
import { CropDisease } from '../types';
import { CROP_DISEASE_DATABASE } from '../data/mockData';

export const CropDiseaseHealth: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeDisease, setActiveDisease] = useState<CropDisease>(CROP_DISEASE_DATABASE[0]);

  // Image Upload and Vision Analysis state
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [visionDiagnosis, setVisionDiagnosis] = useState<any | null>(null);
  const [imageCropContext, setImageCropContext] = useState<string>('Tomato');
  const [imageSymptomsContext, setImageSymptomsContext] = useState<string>('Brown concentric spots on lower leaves');

  const cropsList = ['All', 'Tomato', 'Wheat', 'Rice / Paddy', 'Cotton', 'Potato', 'Maize'];

  const filteredDiseases = CROP_DISEASE_DATABASE.filter((d) => {
    const matchesCrop = selectedCrop === 'All' || d.cropName.toLowerCase().includes(selectedCrop.toLowerCase());
    const matchesSearch =
      d.diseaseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.symptoms.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCrop && matchesSearch;
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result as string);
      setVisionDiagnosis(null);
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSamplePhoto = (sampleUrl: string, cropName: string, symptomDesc: string) => {
    setUploadedImage(sampleUrl);
    setImageCropContext(cropName);
    setImageSymptomsContext(symptomDesc);
    setVisionDiagnosis(null);
  };

  const runVisionAnalysis = async () => {
    if (!uploadedImage) return;

    setIsAnalyzing(true);
    setVisionDiagnosis(null);

    try {
      const response = await fetch('/api/crop-disease-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: uploadedImage,
          mimeType: 'image/jpeg',
          cropName: imageCropContext,
          symptoms: imageSymptomsContext,
        }),
      });

      if (!response.ok) throw new Error('Failed to analyze image');
      const data = await response.json();
      setVisionDiagnosis(data.diagnosis);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Crop Pathology & Health Center</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Crop Disease Identification & Management
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Diagnose foliar symptoms, identify plant pathogens early, and access validated Integrated Pest Management (IPM) protocols balancing organic remedies and calibrated chemical controls.
        </p>

        {/* Mandatory Medical / Diagnostic Disclaimer */}
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-bold">Pathology Disclaimer:</span> Visual symptom analysis and photographic evaluations are preliminary advisory tools. Never treat an AI photographic identification as a 100% certain diagnosis. Environmental abiotic stress and multiple overlapping pathogens can mimic identical symptoms. Always consult your regional agricultural extension officer or certified agronomist before spraying broad-spectrum synthetic pesticides.
          </p>
        </div>
      </div>

      {/* AI Photograph Upload & Diagnosis Section */}
      <div className="bg-gradient-to-br from-[#082819] to-[#04190f] rounded-2xl p-6 sm:p-8 text-white border border-emerald-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-emerald-800/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                <Camera className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">
                AI Leaf Photograph Analysis
              </h2>
            </div>
            <p className="text-xs text-emerald-200/70 mt-1">
              Upload or snap a photo of affected leaves, stems, or fruits for instant computer-vision diagnostic breakdown.
            </p>
          </div>

          <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-900/60 border border-emerald-600/40 px-3 py-1 rounded-full self-start sm:self-auto">
            Multimodal Gemini Vision Engine
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 5 Columns: Image Dropzone and Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative border-2 border-dashed border-emerald-500/40 hover:border-emerald-400 rounded-2xl p-6 text-center bg-black/30 backdrop-blur-sm transition-all group">
              {uploadedImage ? (
                <div className="space-y-3">
                  <img
                    src={uploadedImage}
                    alt="Uploaded plant specimen"
                    className="max-h-56 mx-auto rounded-xl object-contain border border-emerald-500/40 shadow-md"
                  />
                  <div className="flex items-center justify-center gap-2">
                    <label className="cursor-pointer text-xs font-semibold text-emerald-300 hover:text-white bg-white/10 px-3 py-1.5 rounded-lg border border-emerald-500/30">
                      Change Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <button
                      onClick={() => { setUploadedImage(null); setVisionDiagnosis(null); }}
                      className="text-xs text-red-300 hover:text-red-200 bg-red-950/40 px-3 py-1.5 rounded-lg border border-red-800"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              ) : (
                <label className="cursor-pointer block space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-white block">
                      Click to upload plant photo
                    </span>
                    <span className="text-xs text-emerald-200/60 block mt-1">
                      Supports JPG, PNG, WEBP (Max 10 MB)
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Quick 1-Click Sample Photos */}
            <div className="space-y-2">
              <span className="text-xs text-emerald-300/80 font-semibold block">
                Or test with sample field photographs:
              </span>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    handleLoadSamplePhoto(
                      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
                      'Tomato',
                      'Target board brown concentric spots with chlorotic yellow halo'
                    )
                  }
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-emerald-500/30 text-left transition-all"
                >
                  <p className="font-bold text-emerald-300 text-[11px]">Tomato Blight</p>
                  <p className="text-[10px] text-gray-400">Early Blight</p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleLoadSamplePhoto(
                      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
                      'Wheat',
                      'Yellow-orange linear stripe pustules along veins'
                    )
                  }
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-emerald-500/30 text-left transition-all"
                >
                  <p className="font-bold text-emerald-300 text-[11px]">Wheat Rust</p>
                  <p className="text-[10px] text-gray-400">Stripe Rust</p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleLoadSamplePhoto(
                      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
                      'Potato',
                      'Dark water-soaked necrotic lesions on mature foliage'
                    )
                  }
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-emerald-500/30 text-left transition-all"
                >
                  <p className="font-bold text-emerald-300 text-[11px]">Potato Blight</p>
                  <p className="text-[10px] text-gray-400">Late Blight</p>
                </button>
              </div>
            </div>

            {/* Run Analysis Button */}
            <button
              onClick={runVisionAnalysis}
              disabled={!uploadedImage || isAnalyzing}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 text-emerald-950 font-bold text-sm tracking-wide shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Scanning Foliage & Pathogen Signs...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Run AI Pathogen Diagnostic</span>
                </>
              )}
            </button>
          </div>

          {/* Right 7 Columns: Vision Diagnosis Results */}
          <div className="lg:col-span-7 bg-[#061e13] rounded-2xl p-6 border border-emerald-700/50 shadow-inner min-h-[360px] flex flex-col justify-center">
            {visionDiagnosis ? (
              <div className="space-y-4 text-xs animate-in fade-in">
                
                {/* Result Header */}
                <div className="flex items-start justify-between pb-3 border-b border-emerald-800">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">
                      Primary AI Visual Detection
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      {visionDiagnosis.detectedCondition}
                    </h3>
                    <p className="text-emerald-300/80">
                      Classification: {visionDiagnosis.pathogenType}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl font-black text-emerald-400">
                      {visionDiagnosis.confidenceScore}%
                    </span>
                    <p className="text-[10px] text-emerald-200/60 font-semibold">
                      {visionDiagnosis.confidenceLevel} Match
                    </p>
                  </div>
                </div>

                {/* Symptoms Identified */}
                <div>
                  <h4 className="font-bold text-emerald-300 mb-1">Identified Visual Symptoms:</h4>
                  <ul className="space-y-1 pl-1">
                    {visionDiagnosis.identifiedSymptoms?.map((sym: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-emerald-100/90">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Underlying Causes */}
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/60 space-y-1">
                  <h4 className="font-bold text-emerald-300">Underlying Environmental Triggers:</h4>
                  <ul className="space-y-0.5 pl-1 text-emerald-100/80">
                    {visionDiagnosis.underlyingCauses?.map((c: string, i: number) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>

                {/* Biological & Chemical Management */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-emerald-900/30 border border-emerald-600/40 space-y-1">
                    <span className="font-bold text-emerald-300 block">🌿 Organic / Bio Treatment:</span>
                    <ul className="space-y-1 text-emerald-100/80 text-[11px]">
                      {visionDiagnosis.organicTreatment?.map((act: string, i: number) => (
                        <li key={i}>• {act}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-900/30 border border-emerald-600/40 space-y-1">
                    <span className="font-bold text-amber-300 block">🧪 Chemical Intervention (If Severe):</span>
                    <ul className="space-y-1 text-emerald-100/80 text-[11px]">
                      {visionDiagnosis.chemicalTreatment?.map((act: string, i: number) => (
                        <li key={i}>• {act}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Warning note */}
                <p className="text-[10px] text-emerald-400/80 italic pt-1 border-t border-emerald-800/40">
                  {visionDiagnosis.advisoryDisclaimer}
                </p>

              </div>
            ) : (
              <div className="text-center py-10 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                  <Camera className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white text-sm">No Photograph Analyzed Yet</h4>
                <p className="text-xs text-emerald-200/60 max-w-sm mx-auto">
                  Upload a clear close-up picture of an affected crop leaf or choose one of our sample images to view instant pathogenetic diagnostics.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Disease Reference Catalog */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Validated Crop Disease Reference Catalog
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Comprehensive symptom directory with biological prevention and curative agronomy.
            </p>
          </div>

          {/* Search box for catalog */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search diseases or symptoms..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Crop Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {cropsList.map((crop) => (
            <button
              key={crop}
              onClick={() => setSelectedCrop(crop)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCrop === crop
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50'
              }`}
            >
              {crop}
            </button>
          ))}
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDiseases.map((disease) => {
            return (
              <div
                key={disease.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              >
                {/* Image & Badges */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={disease.image}
                    alt={disease.diseaseName}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20">
                      {disease.cropName}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      disease.pathogenType === 'Fungal'
                        ? 'bg-amber-600 text-white'
                        : disease.pathogenType === 'Bacterial'
                        ? 'bg-blue-600 text-white'
                        : disease.pathogenType === 'Viral'
                        ? 'bg-purple-600 text-white'
                        : 'bg-red-600 text-white'
                    }`}>
                      {disease.pathogenType}
                    </span>
                  </div>

                  <span className={`absolute bottom-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    disease.severity === 'Critical'
                      ? 'bg-red-100 text-red-800 border border-red-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}>
                    {disease.severity} Severity
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{disease.diseaseName}</h3>
                    <p className="text-xs text-gray-500 italic">{disease.scientificName}</p>

                    <div className="mt-3 space-y-1.5 text-xs text-gray-700">
                      <span className="font-semibold text-gray-900 block">Primary Symptoms:</span>
                      {disease.symptoms.slice(0, 2).map((s, idx) => (
                        <p key={idx} className="flex items-start gap-1.5 text-[11px] text-gray-600">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{s}</span>
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Actions / View Details */}
                  <div className="pt-3 border-t border-gray-100 space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1 text-[11px]">
                      <span className="font-bold text-emerald-800 block">Organic Preventive Action:</span>
                      <p className="text-gray-600 line-clamp-2">{disease.organicTreatment[0]}</p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1 text-[11px]">
                      <span className="font-bold text-amber-800 block">Chemical Treatment Protocol:</span>
                      <p className="text-gray-600 line-clamp-2">{disease.chemicalControl[0]}</p>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
