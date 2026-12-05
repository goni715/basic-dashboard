"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Loader2, PlayCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCreateTutorialMutation } from "@/redux/features/tutorial/tutorialApi";
import { ErrorToast, SuccessToast } from "@/helpers/ValidationHelper";

interface ITutorialStepItem {
  step: number;
  title: string;
  desc: string;
}

const DEFAULT_STEPS: ITutorialStepItem[] = [
  { step: 1, title: "Research and Select Hospital", desc: "Search and compare accredited hospitals." },
  { step: 2, title: "Check Doctor Availability", desc: "View available doctors and initial consultation fees." },
  { step: 3, title: "Prepare Medical Documents", desc: "Gather existing reports and prescriptions." },
];

interface AddTutorialModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showTrigger?: boolean;
}

const AddTutorialModal = ({
  open: controlledOpen,
  onOpenChange,
  showTrigger = true,
}: AddTutorialModalProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const handleOpenChange = (nextOpen: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };
  const [createTutorial, { isLoading }] = useCreateTutorialMutation();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Travel Tips");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [tags, setTags] = useState("");
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState("Published");
  const [steps, setSteps] = useState<ITutorialStepItem[]>(DEFAULT_STEPS);

  const handleStepChange = (index: number, field: "title" | "desc", value: string) => {
    setSteps((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleAddStep = () => {
    setSteps((prev) => [
      ...prev,
      { step: prev.length + 1, title: "", desc: "" },
    ]);
  };

  const handleRemoveStep = (index: number) => {
    if (steps.length <= 1) return;
    setSteps((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((item, idx) => ({ ...item, step: idx + 1 }))
    );
  };

  const resetForm = () => {
    setTitle("");
    setCategory("Travel Tips");
    setVideoUrl("");
    setThumbnail("");
    setShortDesc("");
    setFullDesc("");
    setTags("");
    setFeatured(false);
    setStatus("Published");
    setSteps(DEFAULT_STEPS);
  };

  const handleSubmit = async (submitStatus?: string) => {
    if (!title.trim()) {
      ErrorToast("Tutorial title is required");
      return;
    }
    if (!videoUrl.trim()) {
      ErrorToast("Video URL is required");
      return;
    }
    if (!shortDesc.trim()) {
      ErrorToast("Short description is required");
      return;
    }

    const payload = {
      title: title.trim(),
      category: category.trim(),
      videoUrl: videoUrl.trim(),
      thumbnail: thumbnail.trim() || undefined,
      shortDesc: shortDesc.trim(),
      fullDesc: fullDesc.trim() || undefined,
      steps: steps.filter((s) => s.title.trim() && s.desc.trim()),
      tags: tags.trim() ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      featured,
      status: submitStatus || status,
    };

    try {
      const res = await createTutorial(payload).unwrap();
      if (res?.success) {
        SuccessToast("Tutorial created successfully!");
        resetForm();
        handleOpenChange(false);
      }
    } catch (error: unknown) {
      const errorData =
        typeof error === "object" && error !== null && "data" in error
          ? error.data
          : null;
      const message =
        typeof errorData === "object" &&
        errorData !== null &&
        "message" in errorData &&
        typeof errorData.message === "string"
          ? errorData.message
          : "Failed to create tutorial";
      ErrorToast(message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {showTrigger && (
        <DialogTrigger
          render={
            <Button className="w-full sm:w-auto h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md gap-2 cursor-pointer">
              <Plus className="h-4 w-4" />
              Add Tutorial
            </Button>
          }
        />
      )}
      <DialogContent className="w-[95vw] max-w-4xl xl:max-w-5xl p-0 overflow-hidden border-0 bg-white rounded-2xl shadow-xl flex flex-col max-h-[90vh]">
        <DialogHeader className="px-6 py-4 border-b border-slate-100 shrink-0">
          <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-blue-600" />
            Add New Tutorial
          </DialogTitle>
          <p className="text-xs text-slate-500">
            Publish video guides and step-by-step instructions for the patient application and website.
          </p>
        </DialogHeader>

        <div className="p-4 md:p-6 overflow-y-auto flex-1 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 text-blue-600">
              Basic Tutorial Info
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Tutorial Title <span className="text-rose-500">*</span>
                </label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Complete Medical Travel Guide 2026"
                  className="h-10 bg-slate-50 border-slate-200 text-xs rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Category</label>
                  <Select value={category} onValueChange={(val) => val && setCategory(val)}>
                    <SelectTrigger className="h-10 bg-slate-50 border-slate-200 text-xs rounded-xl">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Travel Tips">Travel Tips</SelectItem>
                      <SelectItem value="Booking Guide">Booking Guide</SelectItem>
                      <SelectItem value="Consultation Tips">Consultation Tips</SelectItem>
                      <SelectItem value="Medicine Guide">Medicine Guide</SelectItem>
                      <SelectItem value="Hospital Care">Hospital Care</SelectItem>
                      <SelectItem value="General">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Video URL / Link <span className="text-rose-500">*</span>
                  </label>
                  <Input
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... or direct link"
                    className="h-10 bg-slate-50 border-slate-200 text-xs rounded-xl"
                  />
                  <p className="text-[10px] text-slate-400">
                    Paste YouTube, Vimeo, or web video link (video upload not required).
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Thumbnail Image URL (Optional)</label>
                  <Input
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="https://... (auto-generated from YouTube if blank)"
                    className="h-10 bg-slate-50 border-slate-200 text-xs rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Status</label>
                  <Select value={status} onValueChange={(val) => val && setStatus(val)}>
                    <SelectTrigger className="h-10 bg-slate-50 border-slate-200 text-xs rounded-xl">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Published">Published</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Archive">Archive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Switch
                  id="tut-featured-new"
                  checked={featured}
                  onCheckedChange={setFeatured}
                />
                <Label htmlFor="tut-featured-new" className="text-xs font-bold text-slate-700 cursor-pointer">
                  Featured Tutorial (Highlight on website & patient app hero section)
                </Label>
              </div>
            </div>
          </div>

          {/* Description Content */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 text-blue-600">
              Content & Description
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Short Summary / Description <span className="text-rose-500">*</span>
                </label>
                <Textarea
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  placeholder="Brief 1-2 sentence summary for cards..."
                  className="min-h-[70px] bg-slate-50 border-slate-200 text-xs rounded-xl resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Full Description</label>
                <Textarea
                  value={fullDesc}
                  onChange={(e) => setFullDesc(e.target.value)}
                  placeholder="Detailed explanation, instructions, and notes..."
                  className="min-h-[100px] bg-slate-50 border-slate-200 text-xs rounded-xl resize-none"
                />
              </div>
            </div>
          </div>

          {/* Step-by-Step Guide */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-blue-600">
                Step-by-Step Guide
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddStep}
                className="h-7 text-xs border-blue-200 text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer gap-1"
              >
                <Plus className="w-3 h-3" />
                Add Step
              </Button>
            </div>

            <div className="space-y-2.5">
              {steps.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 border border-slate-100 p-3 rounded-xl bg-slate-50/50 items-center"
                >
                  <div className="md:col-span-1 flex items-center justify-center">
                    <span className="h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <Input
                      value={item.title}
                      onChange={(e) => handleStepChange(index, "title", e.target.value)}
                      placeholder="Step Title"
                      className="bg-white border-slate-200 text-xs h-9 rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-6">
                    <Input
                      value={item.desc}
                      onChange={(e) => handleStepChange(index, "desc", e.target.value)}
                      placeholder="Step Details"
                      className="bg-white border-slate-200 text-xs h-9 rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveStep(index)}
                      disabled={steps.length <= 1}
                      className="h-8 w-8 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Tags (comma separated)</label>
            <Input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. medical travel, hospital, visa, 2026"
              className="h-10 bg-slate-50 border-slate-200 text-xs rounded-xl"
            />
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={() => handleOpenChange(false)}
            className="border-slate-200 text-slate-700 hover:bg-slate-100 h-10 px-5 rounded-xl font-medium text-xs cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={() => handleSubmit("Draft")}
            className="border-slate-200 text-slate-700 hover:bg-slate-100 h-10 px-5 rounded-xl font-medium text-xs cursor-pointer"
          >
            Save Draft
          </Button>
          <Button
            type="button"
            disabled={isLoading}
            onClick={() => handleSubmit("Published")}
            className="h-10 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm text-xs cursor-pointer flex items-center gap-1.5"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Save & Publish
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddTutorialModal;
