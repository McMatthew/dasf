import { useEffect, useMemo, useRef, useState } from "react";
import {
  Image,
  Modal,
  Paper,
  ScrollArea,
  Tabs,
  Text,
  TextInput,
} from "@mantine/core";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { useDebouncedValue } from "@mantine/hooks";

// Import all documentation files
import introductionMd from "../assets/docs/introduction.md?raw";
import fileStructureMd from "../assets/docs/file-structure.md?raw";
import documentationPropertiesMd from "../assets/docs/documentation-properties.md?raw";
import complexPropertiesMd from "../assets/docs/complex-properties.md?raw";

import iconSearch from "../assets/search.svg";

interface DasfDocsViewerProps {
  opened: boolean;
  onClose: () => void;
}

const docFiles = [
  { id: "introduction", title: "Introduction", content: introductionMd },
  { id: "file-structure", title: "File Structure", content: fileStructureMd },
  {
    id: "documentation-properties",
    title: "Doc Properties",
    content: documentationPropertiesMd,
  },
  {
    id: "complex-properties",
    title: "Complex Properties",
    content: complexPropertiesMd,
  },
];

const DasfDocsViewer: React.FC<DasfDocsViewerProps> = ({ opened, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm] = useDebouncedValue(searchTerm, 300);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const highlightedRef = useRef<HTMLSpanElement>(null);
  const [activeTab, setActiveTab] = useState<string | null>(docFiles[0].id);
  const currentMarkdown = useMemo(() => {
    return docFiles.find((doc) => doc.id === activeTab) ?? { content: "" };
  }, [activeTab]);

  useEffect(() => {
    if (
      debouncedSearchTerm &&
      highlightedRef.current &&
      scrollAreaRef.current
    ) {
      highlightedRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [debouncedSearchTerm, currentMarkdown]);

  const highlightText = (text: string) => {
    if (!debouncedSearchTerm) {
      return text;
    }
    const regex = new RegExp(`(${debouncedSearchTerm})`, "gi");
    let firstMatch = true;
    return text.split(regex).map((part, index) => {
      if (regex.test(part) && firstMatch) {
        firstMatch = false;
        return (
          <Text component="span" bg="yellow" key={index} ref={highlightedRef}>
            {part}
          </Text>
        );
      } else if (regex.test(part)) {
        return (
          <Text component="span" bg="yellow" key={index}>
            {part}
          </Text>
        );
      }
      return part;
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="DASF Documentation"
      padding="md"
      size="lg"
      withinPortal={false}
    >
      <Tabs value={activeTab} onChange={setActiveTab}>
        <Tabs.List>
          {docFiles.map((doc) => (
            <Tabs.Tab key={doc.id} value={doc.id}>
              {doc.title}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <Tabs.Panel value={activeTab ?? ""} pt="xs">
          <TextInput
            leftSection={<Image h={24} w={24} src={iconSearch} />}
            placeholder="Search documentation"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.currentTarget.value)}
            mb="md"
          />
          <ScrollArea h={"70vh"} viewportRef={scrollAreaRef}>
            <Paper p="md" shadow="xs">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                  // Custom renderer to apply highlighting
                  p: ({ ...props }) => (
                    <Text {...props}>
                      {highlightText(props.children as string)}
                    </Text>
                  ),
                  li: ({ ...props }) => (
                    <li {...props}>
                      {highlightText(props.children as string)}
                    </li>
                  ),
                  // Add other elements if needed
                }}
              >
                {currentMarkdown.content}
              </ReactMarkdown>
            </Paper>
          </ScrollArea>
        </Tabs.Panel>
      </Tabs>
    </Modal>
  );
};

export default DasfDocsViewer;
