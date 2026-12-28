
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  Search,
  X,
  MapPin,
} from "lucide-react";
import type {
  Map as LeafletMap,
  LatLngBounds,
  CircleMarker,
} from "leaflet";
import {
  locations,
  type LocationCategory,
} from "@/data/locations/locations";

type CategoryFilter = "all" | LocationCategory;

const categoryOptions: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Locations" },
  { id: "city", label: "Cities" },
  { id: "landmark", label: "Landmarks" },
  { id: "poi", label: "Buildings & POI" },
  { id: "lake", label: "Lakes" },
  { id: "beach", label: "Beaches" },
  { id: "countryside", label: "Countryside" },
  { id: "airport", label: "Airports" },
  { id: "national-park", label: "National Parks" },
  { id: "island", label: "Islands" },
];

const categoryColors: Record<LocationCategory, string> = {
  city: "#A855F7",
  landmark: "#F59E0B",
  lake: "#38BDF8",
  beach: "#F472B6",
  countryside: "#84CC16",
  airport: "#22C55E",
  "national-park": "#10B981",
  island: "#E879F9",
  poi: "#FB923C",
};

export default function WorldMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapElement = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<LeafletMap | null>(null);
  const mapBounds = useRef<LatLngBounds | null>(null);
  const initialZoom = useRef(0);
  const markerRefs = useRef<Record<string, CircleMarker>>({});
  const selectedCategoryRef = useRef<CategoryFilter>("all");

  const [zoom, setZoom] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");

  selectedCategoryRef.current = selectedCategory;

  const filteredLocations = locations.filter((location) => {
    if (
      selectedCategory !== "all" &&
      location.category !== selectedCategory
    ) {
      return false;
    }

    const query = searchQuery.trim().toLowerCase();
    if (!query) return false;

    const searchableText = [
      location.name,
      location.category.replaceAll("-", " "),
      location.description,
      location.searchTerms,
    ]
      .join(" ")
      .toLowerCase();

    return query
      .split(/\s+/)
      .every((word) => searchableText.includes(word));
  });

  const categoryCounts = categoryOptions.map((category) => ({
    ...category,
    count:
      category.id === "all"
        ? locations.length
        : locations.filter(
            (location) => location.category === category.id
          ).length,
  }));

  const selectLocation = (location: (typeof locations)[number]) => {
    const map = mapInstance.current;
    const marker = markerRefs.current[location.id];

    setSearchQuery(location.name);
    setShowResults(false);

    if (!map || !marker) return;

    const targetZoom = Math.min(
      map.getMaxZoom(),
      Math.max(map.getZoom(), initialZoom.current + 1)
    );

    map.flyTo(marker.getLatLng(), targetZoom, {
      animate: true,
      duration: 0.8,
    });

    marker.openPopup();
  };

  useEffect(() => {
    let active = true;

    async function initializeMap() {
      const L = await import("leaflet");

      if (!active || !mapElement.current || mapInstance.current) return;

      const image = new Image();
      image.src = "/images/leonida-map.png";

      try {
        await image.decode();
      } catch {
        console.error("Leonida map image could not be loaded.");
        return;
      }

      if (!active || !mapElement.current) return;

      const bounds = L.latLngBounds(
        [0, 0],
        [image.naturalHeight, image.naturalWidth]
      );

      mapBounds.current = bounds;

      const map = L.map(mapElement.current, {
        crs: L.CRS.Simple,
        minZoom: -1,
        maxZoom: 5,
        zoomSnap: 0.5,
        zoomDelta: 0.5,
        wheelPxPerZoomLevel: 120,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: true,
        doubleClickZoom: true,
        touchZoom: true,
        maxBounds: bounds,
        maxBoundsViscosity: 1,
        bounceAtZoomLimits: false,
      });

      mapInstance.current = map;

      L.imageOverlay(image.src, bounds).addTo(map);

      locations.forEach((location) => {
        const marker = L.circleMarker(
          [
            (image.naturalHeight * location.position.y) / 100,
            (image.naturalWidth * location.position.x) / 100,
          ],
          {
            radius: 8,
            color: "#FFFFFF",
            weight: 2,
            fillColor: categoryColors[location.category],
            fillOpacity: 1,
          }
        );

        const popup = document.createElement("div");
        popup.style.minWidth = "250px";
        popup.style.padding = "4px";

        const label = document.createElement("div");
        label.textContent = "LEONIDA LOCATION";
        label.style.fontSize = "10px";
        label.style.fontWeight = "700";
        label.style.letterSpacing = "1.5px";
        label.style.color = "#9333EA";
        label.style.marginBottom = "8px";

        const title = document.createElement("h3");
        title.textContent = location.name;
        title.style.fontSize = "17px";
        title.style.fontWeight = "800";
        title.style.color = "#111827";
        title.style.margin = "0 0 9px";

        const category = document.createElement("span");
        category.textContent = location.category.replaceAll("-", " ");
        category.style.display = "inline-block";
        category.style.padding = "5px 10px";
        category.style.borderRadius = "20px";
        category.style.background = "#F3E8FF";
        category.style.color = "#7E22CE";
        category.style.fontSize = "11px";
        category.style.fontWeight = "700";
        category.style.textTransform = "capitalize";
        category.style.marginBottom = "10px";

        const description = document.createElement("p");
        description.textContent = location.description;
       description.style.fontSize = "14px";
        description.style.lineHeight = "1.6";
        description.style.color = "#475569";
        description.style.margin = "0";

       const detailLink = document.createElement("a");
detailLink.href = `/map/${location.id}`;
detailLink.textContent = "View Location Details";
detailLink.style.display = "inline-block";
detailLink.style.marginTop = "12px";
detailLink.style.color = "#7E22CE";
detailLink.style.fontSize = "12px";
detailLink.style.fontWeight = "700";
detailLink.style.textDecoration = "none";

popup.append(label, title, category, description, detailLink);
       marker.bindPopup(popup, {
  maxWidth: 340,
  minWidth: 260,
  className: "world-location-popup",
  autoPan: true,
});
        markerRefs.current[location.id] = marker;

        if (
          selectedCategoryRef.current === "all" ||
          location.category === selectedCategoryRef.current
        ) {
          marker.addTo(map);
        }
      });

      requestAnimationFrame(() => {
        if (!active) return;

        map.invalidateSize();
        map.fitBounds(bounds, { animate: false });

        const startingZoom = map.getZoom();

        initialZoom.current = startingZoom;
        map.setMinZoom(startingZoom);
        map.setMaxBounds(bounds);

        setZoom(startingZoom);
      });

      map.on("zoomend", () => {
        setZoom(map.getZoom());
      });
    }

    initializeMap();

    return () => {
      active = false;
      mapInstance.current?.remove();
      mapInstance.current = null;
      mapBounds.current = null;
      markerRefs.current = {};
    };
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    locations.forEach((location) => {
      const marker = markerRefs.current[location.id];
      if (!marker) return;

      const shouldShow =
        selectedCategory === "all" ||
        location.category === selectedCategory;

      const isVisible = map.hasLayer(marker);

      if (shouldShow && !isVisible) {
        marker.addTo(map);
      } else if (!shouldShow && isVisible) {
        marker.closePopup();
        map.removeLayer(marker);
      }
    });

    setSearchQuery("");
    setShowResults(false);
  }, [selectedCategory]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        document.fullscreenElement === containerRef.current
      );

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          mapInstance.current?.invalidateSize();
        });
      });
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  const zoomIn = () => {
    const map = mapInstance.current;
    if (!map) return;

    map.setZoom(map.getZoom() + 0.5);
  };

  const zoomOut = () => {
    const map = mapInstance.current;
    if (!map) return;

    if (map.getZoom() > initialZoom.current) {
      map.setZoom(
        Math.max(initialZoom.current, map.getZoom() - 0.5)
      );
    }
  };

  const resetZoom = () => {
    const map = mapInstance.current;
    const bounds = mapBounds.current;

    if (!map || !bounds) return;

    map.stop();
    map.fitBounds(bounds, { animate: true, duration: 0.3 });
  };

  const fullscreen = async () => {
    const element = containerRef.current;
    if (!element) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await element.requestFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  return (
    <div
      ref={containerRef}
      className="world-map-container overflow-hidden rounded-2xl border border-purple-500/20 bg-[#090d19]"
      style={{
        width: "100%",
        height: isFullscreen ? "100vh" : undefined,
        borderRadius: isFullscreen ? "0" : undefined,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Search and category toolbar - outside the map */}
      <div className="world-map-toolbar relative z-[1001] flex flex-col gap-3 border-b border-purple-500/20 p-3 sm:p-4">
        <div className="relative w-full max-w-md">
          <div className="world-map-search flex items-center gap-2 rounded-xl border px-3 py-3 shadow-sm">
            <Search size={18} className="shrink-0 text-purple-500" />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              placeholder="Search locations..."
              aria-label="Search map locations"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setShowResults(false);
                }}
                aria-label="Clear search"
                className="world-map-clear flex h-7 w-7 items-center justify-center rounded-lg"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {showResults && searchQuery.trim() && (
            <div className="world-map-results absolute left-0 right-0 top-full z-[1100] mt-2 max-h-64 overflow-y-auto rounded-xl border shadow-xl">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((location) => (
                  <button
                    key={location.id}
                    type="button"
                    onClick={() => selectLocation(location)}
                    className="world-map-result-item block w-full border-b px-4 py-3 text-left last:border-0"
                  >
                    <span className="block text-sm font-semibold">
                      {location.name}
                    </span>

                    <span className="mt-1 block text-xs opacity-75">
                      {location.category.replaceAll("-", " ")} ·{" "}
                      {location.description}
                    </span>
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-sm opacity-75">
                  No locations found in this category.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {categoryCounts.map((category) => {
            const isActive = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`world-map-category flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${
                  isActive ? "is-active" : ""
                }`}
              >
                {category.id !== "all" && <MapPin size={13} />}

                {category.label}

                <span className="world-map-count rounded-full px-1.5 py-0.5 text-[10px]">
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map area */}
      <div
        className="world-map-stage relative min-h-0 flex-1"
        style={{ minHeight: isFullscreen ? "0" : "420px" }}
      >
        <div
          ref={mapElement}
          className="world-map-canvas w-full"
          style={{
            height: isFullscreen ? "100%" : "420px",
            minHeight: isFullscreen ? "0" : "420px",
            backgroundColor: "#090d19",
          }}
        />

        <div className="absolute right-4 top-4 z-[1000] flex flex-col gap-2">
          <button
            onClick={zoomIn}
            aria-label="Zoom in"
            className="world-map-control flex h-11 w-11 items-center justify-center rounded-xl"
          >
            <Plus size={20} />
          </button>

          <button
            onClick={zoomOut}
            aria-label="Zoom out"
            className="world-map-control flex h-11 w-11 items-center justify-center rounded-xl"
          >
            <Minus size={20} />
          </button>

          <button
            onClick={resetZoom}
            aria-label="Reset zoom"
            className="world-map-control flex h-11 w-11 items-center justify-center rounded-xl"
          >
            <RotateCcw size={18} />
          </button>

          <button
            onClick={fullscreen}
            aria-label="Fullscreen map"
            className="world-map-control flex h-11 w-11 items-center justify-center rounded-xl"
          >
            <Maximize2 size={18} />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 z-[1000] rounded-lg border border-purple-400/20 bg-[#101421]/95 px-3 py-2 text-xs text-slate-300">
          ZOOM: {zoom.toFixed(1)}x
        </div>
      </div>
    </div>
  );
}
