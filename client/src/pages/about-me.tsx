import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, Quote, Calendar, MapPin, Star, BookOpen, Users, Lightbulb, Upload, Plus } from "lucide-react";
import { ObjectUploader } from "@/components/ObjectUploader";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { AboutMeSectionWithContent, AboutMeQuote, AboutMeImage } from "@shared/schema";
import type { UploadResult } from "@uppy/core";

export default function AboutMePage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: sections = [], isLoading: sectionsLoading } = useQuery<AboutMeSectionWithContent[]>({
    queryKey: ["/api/about-me/sections"],
  });

  const { data: quotes = [], isLoading: quotesLoading } = useQuery<AboutMeQuote[]>({
    queryKey: ["/api/about-me/quotes"],
  });

  // Mutation for saving uploaded images
  const saveImageMutation = useMutation({
    mutationFn: async (imageData: any) => {
      return await apiRequest("/api/about-me/images", {
        method: "PUT",
        body: imageData,
      });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Image uploaded successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/about-me/sections"] });
      queryClient.invalidateQueries({ queryKey: ["/api/about-me/images"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
      console.error("Upload error:", error);
    },
  });

  const handleImageUpload = async () => {
    const response = await fetch("/api/objects/upload", { method: "POST" });
    const data = await response.json();
    return {
      method: "PUT" as const,
      url: data.uploadURL,
    };
  };

  const handleUploadComplete = (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful.length > 0) {
      const uploadedFile = result.successful[0];
      const imageData = {
        imageURL: uploadedFile.uploadURL,
        title: uploadedFile.name || "Uploaded Image",
        altText: `Personal photo - ${uploadedFile.name}`,
        isProfileImage: false,
        isPrimary: false,
      };
      saveImageMutation.mutate(imageData);
    }
  };

  if (sectionsLoading || quotesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading personal story...</p>
        </div>
      </div>
    );
  }

  const getSectionIcon = (slug: string) => {
    switch (slug) {
      case "childhood": return <Heart className="h-5 w-5" />;
      case "education": return <BookOpen className="h-5 w-5" />;
      case "struggles": return <Star className="h-5 w-5" />;
      case "worldview": return <Lightbulb className="h-5 w-5" />;
      case "relationships": return <Users className="h-5 w-5" />;
      default: return <Quote className="h-5 w-5" />;
    }
  };

  const getEmotionalToneColor = (tone?: string) => {
    switch (tone) {
      case "happy": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "challenging": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "inspiring": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "nostalgic": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "proud": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            <Avatar className="h-32 w-32 mx-auto border-4 border-primary/20">
              <AvatarImage src="/api/placeholder/150/150" alt="Profile" />
              <AvatarFallback className="text-2xl">PK</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-2 -right-2 h-8 w-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            About Pankaj Kumar
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My personal journey, experiences, and the stories that shaped who I am today
          </p>
          
          {/* Upload Button */}
          <div className="mt-6">
            <ObjectUploader
              maxNumberOfFiles={1}
              maxFileSize={5242880} // 5MB
              onGetUploadParameters={handleImageUpload}
              onComplete={handleUploadComplete}
              buttonClassName="bg-primary/10 hover:bg-primary/20 text-primary border-primary/20"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Personal Photo
            </ObjectUploader>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Story Sections */}
          <div className="lg:col-span-2 space-y-8">
            {sections.length === 0 ? (
              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Personal Stories Coming Soon</h3>
                  <p className="text-muted-foreground text-center">
                    I'm currently crafting personal stories to share my journey, experiences, and the moments that shaped me.
                  </p>
                </CardContent>
              </Card>
            ) : (
              sections.map((section) => (
                <Card key={section.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="bg-muted/30">
                    <div className="flex items-center gap-3">
                      {getSectionIcon(section.slug)}
                      <div>
                        <CardTitle className="text-xl">{section.title}</CardTitle>
                        {section.description && (
                          <CardDescription className="mt-1">{section.description}</CardDescription>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    {section.content.length === 0 ? (
                      <p className="text-muted-foreground italic">Stories for this section are being written...</p>
                    ) : (
                      <div className="space-y-6">
                        {section.content.map((content) => (
                          <div key={content.id} className="border-l-4 border-primary/20 pl-4">
                            {content.title && (
                              <h4 className="font-semibold text-lg mb-2">{content.title}</h4>
                            )}
                            
                            <div className="prose prose-sm max-w-none mb-4 dark:prose-invert">
                              <p className="text-muted-foreground leading-relaxed">
                                {content.content}
                              </p>
                            </div>

                            {/* Content Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {content.emotionalTone && (
                                <Badge 
                                  variant="secondary" 
                                  className={getEmotionalToneColor(content.emotionalTone)}
                                >
                                  {content.emotionalTone}
                                </Badge>
                              )}
                              {content.timeframe && (
                                <Badge variant="outline" className="gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {content.timeframe}
                                </Badge>
                              )}
                              {content.type && content.type !== "story" && (
                                <Badge variant="outline">{content.type}</Badge>
                              )}
                            </div>

                            {/* Content Images */}
                            {(content as any).images && (content as any).images.length > 0 && (
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                                {(content as any).images.map((image: AboutMeImage) => (
                                  <div key={image.id} className="relative group">
                                    <img
                                      src={image.imageUrl}
                                      alt={image.altText || image.title || "Memory"}
                                      className="w-full h-32 object-cover rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
                                    />
                                    {(image.caption || image.year) && (
                                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-end p-2">
                                        <div className="text-white text-xs">
                                          {image.caption && <p>{image.caption}</p>}
                                          {image.year && (
                                            <p className="flex items-center gap-1 mt-1">
                                              <Calendar className="h-3 w-3" />
                                              {image.year}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Personal Quotes & Beliefs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Quote className="h-5 w-5" />
                  Personal Philosophy
                </CardTitle>
                <CardDescription>
                  Beliefs and insights that guide my journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                {quotes.length === 0 ? (
                  <p className="text-muted-foreground italic text-sm">
                    Personal quotes and beliefs will be shared here soon.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {quotes.slice(0, 3).map((quote) => (
                      <div key={quote.id} className="border-l-2 border-primary/20 pl-3">
                        <blockquote className="text-sm italic mb-2">
                          "{quote.quote}"
                        </blockquote>
                        {quote.context && (
                          <p className="text-xs text-muted-foreground">
                            {quote.context}
                          </p>
                        )}
                        {quote.category && (
                          <Badge variant="outline" className="mt-2 text-xs">
                            {quote.category}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Personal Highlights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Based in India</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Heart className="h-4 w-4 text-muted-foreground" />
                  <span>AI & Technology Enthusiast</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>Team Builder & Mentor</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span>Continuous Learner</span>
                </div>
              </CardContent>
            </Card>

            {/* Fun Facts */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Fun Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>🎯 Passionate about turning ideas into reality</p>
                <p>📚 Always reading about emerging technologies</p>
                <p>🌱 Believes in continuous growth and learning</p>
                <p>💡 Enjoys solving complex problems creatively</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 text-center">
          <Separator className="mb-8" />
          <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I'd love to hear your story too. Whether you want to collaborate, share experiences, 
            or just have a conversation about life and technology, feel free to reach out.
          </p>
          <div className="flex justify-center gap-4">
            <Badge variant="outline" className="px-4 py-2">
              Always open to meaningful conversations
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}