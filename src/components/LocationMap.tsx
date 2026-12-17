import { useEffect, useRef, useState } from "react";
import { MAPS_HREF, RESTAURANT_POSITION } from "@/lib/contact-links";
import { useContent } from "@/hooks/useContent";

type MapsApi = {
  Map: new (el: HTMLElement, options: Record<string, unknown>) => unknown;
  Marker: new (options: Record<string, unknown>) => unknown;
};
type MapsWindow = Window & { google?: { maps?: MapsApi }; __initLocationMap?: () => void; gm_authFailure?: () => void };

let loader: Promise<MapsApi> | undefined;

function loadMaps(): Promise<MapsApi> {
  loader ??= new Promise<MapsApi>((resolve, reject) => {
    const w = window as MapsWindow;
    w.gm_authFailure = () => window.dispatchEvent(new Event("location-map-auth-failure"));
    const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"] as string | undefined;
    const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"] as string | undefined;
    if (!key) return reject(new Error("Google Maps key missing"));
    w.__initLocationMap = () => (w.google?.maps ? resolve(w.google.maps) : reject(new Error("Google Maps unavailable")));
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__initLocationMap&language=nl&region=NL${channel ? `&channel=${channel}` : ""}`;
    script.async = true;
    script.onerror = () => reject(new Error("Google Maps failed to load"));
    document.head.appendChild(script);
  });
  return loader;
}

export function LocationMap() {
  const { siteContent } = useContent();
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const onAuthFailure = () => { if (active) setFailed(true); };
    window.addEventListener("location-map-auth-failure", onAuthFailure);
    loadMaps()
      .then((maps) => {
        if (!active || !container.current) return;
        const map = new maps.Map(container.current, {
          center: RESTAURANT_POSITION,
          zoom: 16,
          clickableIcons: false,
          mapTypeControl: false,
          streetViewControl: false,
        });
        new maps.Marker({ map, position: RESTAURANT_POSITION, title: siteContent.map.markerTitle });
      })
      .catch(() => { if (active) setFailed(true); });
    return () => {
      active = false;
      window.removeEventListener("location-map-auth-failure", onAuthFailure);
    };
  }, []);

  return (
    <div className={"reserve__map"}>
      <div ref={container} className={"reserve__map-canvas"} role="region" aria-label={siteContent.map.regionLabel} aria-hidden={failed || undefined} style={failed ? { visibility: "hidden" } : undefined} />
      {failed ? (
        <p className={"reserve__map-fallback"}>
          {siteContent.map.loadError} <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer">{siteContent.map.openInMaps}</a>
        </p>
      ) : null}
    </div>
  );
}
