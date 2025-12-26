import {
  Button,
  Rows,
  Text,
  Title,
  Box,
  LoadingIndicator,
  Alert,
  Columns,
  Column,
  Badge,
  TextInput,
  FormField,
} from "@canva/app-ui-kit";
import { addElementAtCursor, addPage } from "@canva/design";
import { useState, useEffect } from "react";
import * as styles from "styles/components.css";
import { useFeatureSupport } from "@canva/app-hooks";

// Grace Helper API URL
const GRACE_HELPER_API = "https://grace-helper-app.onrender.com";

type ContentSlide = {
  headline: string;
  body: string | null;
};

type GeneratedContent = {
  id: string;
  title: string;
  createdAt: string;
  brand: {
    name: string;
    primaryColor: string;
  };
  content: {
    type: string;
    slideCount: number;
    slides: ContentSlide[];
    caption: string;
    hashtags: string[];
  };
};

type AppState = "login" | "loading" | "ready" | "error";

export const App = () => {
  const [state, setState] = useState<AppState>("login");
  const [error, setError] = useState<string>("");
  const [token, setToken] = useState<string>("");
  const [designs, setDesigns] = useState<GeneratedContent[]>([]);
  const [selectedDesign, setSelectedDesign] = useState<GeneratedContent | null>(null);
  const [importing, setImporting] = useState(false);

  const isSupported = useFeatureSupport();
  const canAddElements = isSupported(addElementAtCursor);

  useEffect(() => {
    const savedToken = localStorage.getItem("grace_helper_token");
    if (savedToken) {
      setToken(savedToken);
      fetchDesigns(savedToken);
    }
  }, []);

  const fetchDesigns = async (authToken: string) => {
    setState("loading");
    try {
      const res = await fetch(`${GRACE_HELPER_API}/api/canva/designs`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem("grace_helper_token");
          setState("login");
          return;
        }
        throw new Error("Failed to fetch designs");
      }
      const data = await res.json();
      setDesigns(data.designs || []);
      setState("ready");
    } catch (err) {
      setError("Failed to connect to Grace Helper");
      setState("error");
    }
  };

  const handleLogin = async () => {
    if (!token.trim()) {
      setError("Please enter your API token");
      return;
    }
    localStorage.setItem("grace_helper_token", token);
    await fetchDesigns(token);
  };

  const importDesign = async (design: GeneratedContent) => {
    if (!canAddElements) {
      setError("Cannot add elements on this page");
      return;
    }
    setImporting(true);
    try {
      const { slides } = design.content;
      const { primaryColor } = design.brand;

      for (let i = 0; i < slides.length; i++) {
        const slide = slides[i];
        if (i > 0) {
          await addPage({ background: { color: "#FFFFFF" } });
        }
        if (slide.headline) {
          await addElementAtCursor({
            type: "text",
            children: [slide.headline],
            fontSize: 48,
            fontWeight: "bold",
            color: primaryColor || "#2C2825",
            textAlign: "center",
          });
        }
        if (slide.body) {
          await addElementAtCursor({
            type: "text",
            children: [slide.body],
            fontSize: 24,
            fontWeight: "normal",
            color: "#5C5650",
            textAlign: "center",
          });
        }
      }
      setImporting(false);
      setSelectedDesign(null);
    } catch (err) {
      console.error("Import error:", err);
      setError("Failed to import design");
      setImporting(false);
    }
  };

  if (state === "login") {
    return (
      <div className={styles.scrollContainer}>
        <Rows spacing="3u">
          <Title size="medium">Grace Helper</Title>
          <Text>Import AI-generated content into Canva</Text>
          <FormField
            label="API Token"
            value={token}
            control={(props) => (
              <TextInput {...props} placeholder="Paste token" onChange={(v) => setToken(v)} />
            )}
          />
          {error && <Alert tone="critical"><Text>{error}</Text></Alert>}
          <Button variant="primary" onClick={handleLogin} stretch>Connect</Button>
        </Rows>
      </div>
    );
  }

  if (state === "loading") {
    return (
      <div className={styles.scrollContainer}>
        <Box padding="4u"><LoadingIndicator size="large" /></Box>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className={styles.scrollContainer}>
        <Rows spacing="2u">
          <Alert tone="critical"><Text>{error}</Text></Alert>
          <Button variant="secondary" onClick={() => setState("login")} stretch>Try Again</Button>
        </Rows>
      </div>
    );
  }

  if (selectedDesign) {
    return (
      <div className={styles.scrollContainer}>
        <Rows spacing="2u">
          <Button variant="tertiary" onClick={() => setSelectedDesign(null)}>Back</Button>
          <Title size="medium">{selectedDesign.title}</Title>
          <Badge tone="assist">{selectedDesign.brand.name}</Badge>
          {selectedDesign.content.slides.map((slide, i) => (
            <Box key={i} padding="2u" background="neutralLow" borderRadius="standard">
              <Text weight="bold">{slide.headline}</Text>
              {slide.body && <Text size="small">{slide.body}</Text>}
            </Box>
          ))}
          <Button variant="primary" onClick={() => importDesign(selectedDesign)} loading={importing} stretch>
            Import to Canva
          </Button>
        </Rows>
      </div>
    );
  }

  return (
    <div className={styles.scrollContainer}>
      <Rows spacing="2u">
        <Title size="medium">Your Content</Title>
        {designs.length === 0 ? (
          <Text>No content yet. Create in Grace Helper first.</Text>
        ) : (
          designs.map((d) => (
            <Box key={d.id} padding="2u" background="neutralLow" borderRadius="large" onClick={() => setSelectedDesign(d)}>
              <Text weight="bold">{d.title}</Text>
              <Badge>{d.content.slideCount} slides</Badge>
            </Box>
          ))
        )}
        <Button variant="tertiary" onClick={() => { localStorage.removeItem("grace_helper_token"); setState("login"); }} stretch>
          Disconnect
        </Button>
      </Rows>
    </div>
  );
};
