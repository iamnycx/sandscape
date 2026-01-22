"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { PredictionData } from "./prediction-data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import axios from "axios";

export interface ImageDataType {
  id: number;
  image_id: string;
  data: {
    grain_prediction: {
      size_mm: number;
      distribution_mm: {
        D10: number;
        D16: number;
        D25: number;
        D50: number;
        D50mean: number;
        D65: number;
        D75: number;
        D84: number;
        D90: number;
      };
    };
    coin_prediction: {
      mm_per_pixel: number;
      coin_label: string;
      coin_center_x: number;
      coin_center_y: number;
      coin_radius_px: number;
    };
  } | null;
}

export default function DataPage() {
  const [imagesData, setImagesData] = useState<ImageDataType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // myImages maps image_id (filename) => src (object URL or absolute URL)
  const [myImages, setMyImages] = useState<Record<string, string>>({});

  // keep track of created object URLs so we can revoke them
  const objectUrlsRef = useRef<string[]>([]);

  // Adjust this to where your server exposes image files by filename.
  // e.g. "http://127.0.0.1:8080/uploads/" or "http://127.0.0.1:8080/media/"
  const IMAGE_BASE_URL = "http://127.0.0.1:8080/uploads/";

  const fetchImageEndpoint = async (id: number) => {
    const url = `http://127.0.0.1:8080/getimage/${id}`;

    // Try fetching as a blob first (in case endpoint returns image binary)
    try {
      const blobResponse = await axios.get(url, { responseType: "blob" });
      const blob = blobResponse.data;
      // If response is actually an image blob (size > small threshold and type begins with image/)
      if (
        blob &&
        blob.size > 100 &&
        blob.type &&
        blob.type.startsWith("image/")
      ) {
        const objectUrl = URL.createObjectURL(blob);
        objectUrlsRef.current.push(objectUrl);
        return { src: objectUrl, image_id: undefined };
      }
      // Otherwise fallthrough to try JSON below
    } catch (err) {
      // ignore blob-read errors and try reading JSON next
    }

    // Try to GET JSON (endpoint might return { image_id: "Sample3.jpg", ... })
    try {
      const jsonResp = await axios.get(url);
      const data = jsonResp.data;
      // If endpoint returns a filename use it to build an absolute URL (fallback)
      if (data && typeof data.image_id === "string" && data.image_id.length) {
        const builtUrl = `${IMAGE_BASE_URL}${encodeURIComponent(
          data.image_id
        )}`;
        return { src: builtUrl, image_id: data.image_id };
      }
    } catch (err) {
      // finally, if everything fails, return null
    }

    return null;
  };

  // initial fetch for list of image metadata
  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8080/image");
        const data: ImageDataType[] = await response.json();
        if (!mounted) return;
        setImagesData((prevData) => {
          const hasChanged = JSON.stringify(prevData) !== JSON.stringify(data);
          return hasChanged ? data : prevData;
        });
      } catch (error) {
        console.error("Error fetching images:", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();
    const intervalId = setInterval(fetchData, 1000);
    return () => {
      mounted = false;
      clearInterval(intervalId);
    };
  }, []);

  // Watch imagesData and fetch each image (only when a new image_id is seen)
  useEffect(() => {
    let cancelled = false;

    const fetchAllImages = async () => {
      // Create a shallow copy to update in batch
      const nextImagesMap: Record<string, string> = { ...myImages };

      // For each imagesData item that doesn't already have a mapping, fetch it
      await Promise.all(
        imagesData.map(async (item) => {
          // skip if we already have the src for this image_id
          if (item.image_id && nextImagesMap[item.image_id]) return;

          const result = await fetchImageEndpoint(item.id);
          if (cancelled) return;
          if (result && result.src) {
            // prefer to key mapping by item.image_id if available (so rendering is deterministic)
            const key = item.image_id ?? result.image_id ?? String(item.id);
            nextImagesMap[key] = result.src;
          }
        })
      );

      if (!cancelled) {
        setMyImages(nextImagesMap);
      }
    };

    // Only fetch images if there are items
    if (imagesData.length > 0) fetchAllImages();

    return () => {
      cancelled = true;
    };
  }, [imagesData]); 

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        try {
          URL.revokeObjectURL(url);
        } catch {
          /* ignore */
        }
      }
      objectUrlsRef.current = [];
    };
  }, []);

  return (
    <div className="flex flex-1 scroll-auto">
      <div className="flex h-full w-full flex-1 flex-col gap-2 p-2 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
          <div className="h-20 w-full rounded-lg bg-muted flex p-4 items-center relative gap-2 ">
            <h1>
              Total Images: {imagesData.length}
              <br />
              <span className="text-xs font-light tracking-tight">
                Total number of images processed.
              </span>
            </h1>
          </div>
          <div className="h-20 w-full rounded-lg bg-muted flex p-4 items-center relative gap-2">
            <h1>
              Avg model res time:
              <br />
              <span className="text-xs font-light tracking-tight">
                Average time it takes to analyize image.
              </span>
            </h1>
          </div>
        </div>
        <div className="flex flex-1 gap-2">
          <div className="h-full w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {loading
                ? Array.from({ length: 6 }).map((_, index) => (
                    <div
                      key={index}
                      className="rounded-lg overflow-hidden bg-accent animate-pulse"
                    >
                      <div className="w-full h-48 bg-muted"></div>
                      <div className="p-4">
                        <div className="h-4 bg-muted"></div>
                        <div className="space-y-2">
                          <div className="h-3 bg-muted rounded w-1/2"></div>
                          <div className="h-3 bg-muted rounded w-5/6"></div>
                          <div className="h-3 bg-muted rounded w-4/6"></div>
                        </div>
                      </div>
                    </div>
                  ))
                : imagesData.map((image) => {
                    const src =
                      (image.image_id && myImages[image.image_id]) ||
                      myImages[String(image.id)] ||
                      "";

                    return (
                      <div
                        key={image.id}
                        className="rounded-lg overflow-hidden bg-muted flex flex-col"
                      >
                        <div
                          className="relative w-full"
                          style={{ paddingTop: "60%" }}
                        >
                          {src ? (
                            <Image
                              src={src}
                              alt={image.image_id ?? `image-${image.id}`}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-muted flex items-center justify-center">
                              <span className="text-xs">No preview yet</span>
                            </div>
                          )}

                          {image.data === null && (
                            <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-[1px] z-10">
                              <h1 className="animate-pulse">
                                Analyzing The Image...
                              </h1>
                            </div>
                          )}
                        </div>
                        <div className="p-4 grow">
                          <Link
                            href={
                              image.data === null
                                ? "#"
                                : `/feed/data/${image.id}`
                            }
                          >
                            <Button
                              className="w-full"
                              disabled={image.data === null}
                            >
                              {image.data === null
                                ? "Wait for model response"
                                : "Know more about this sample"}
                            </Button>
                          </Link>
                          <PredictionData data={image.data} />
                        </div>
                      </div>
                    );
                  })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
