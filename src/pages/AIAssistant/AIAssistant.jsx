import { useEffect, useMemo, useRef, useState } from "react";
import { Menu } from "lucide-react";
import PageContainer from "../../components/layout/PageContainer/PageContainer.jsx";
import {
  assistantPageHeader,
  assistantStatus,
  conversations,
  suggestionQuestions,
} from "../../data/chatData.js";
import { useSimulation } from "../../hooks/useSimulation.js";
import { askGeminiCopilot } from "../../services/geminiService.js";
import ChatHeader from "./components/ChatHeader.jsx";
import ConversationList from "./components/ConversationList.jsx";
import InfoPanel from "./components/InfoPanel.jsx";
import MessageCard from "./components/MessageCard.jsx";
import MessageInput from "./components/MessageInput.jsx";
import styles from "./AIAssistant.module.css";

const safetyMessagesByEvent = {
  "Simulation Started": {
    severity: "Info",
    title: "Simulation started.",
    message: "Factory operating normally.",
    recommendation: "Continue standard monitoring.",
  },
  "Gas Increasing": {
    severity: "Warning",
    title: "Warning.",
    message: "Gas concentration is increasing.",
    recommendation: "Continue monitoring Boiler Room.",
  },
  "Workers Entered Zone": {
    severity: "Warning",
    title: "High Risk detected.",
    message: "Workers are inside the affected area.",
    recommendation: "Prepare evacuation procedures.",
  },
  "Emergency Triggered": {
    severity: "Critical",
    title: "Critical Emergency.",
    message: "Gas level exceeds safe threshold.",
    recommendation: "Immediately evacuate all workers.",
  },
  "Simulation Completed": {
    severity: "Success",
    title: "Simulation completed.",
    message: "Incident report is ready for review.",
    recommendation: "Review the incident report and confirm response readiness.",
  },
};

function getCurrentTime() {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

export default function AIAssistant() {
  const simulation = useSimulation();
  const {
    addAIMessage,
    aiMessages,
    currentRiskLevel,
    factoryStatus,
    selectedZone,
    timeline,
  } = simulation;
  const [activeConversationId, setActiveConversationId] = useState(conversations[0].id);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const latestMessageRef = useRef(null);
  const currentTime = useMemo(() => getCurrentTime(), []);

  useEffect(() => {
    const existingMessageIds = new Set(aiMessages.map((message) => message.id));

    timeline.forEach((event) => {
      const messageTemplate = safetyMessagesByEvent[event.event];
      const messageId = `safety-${event.event}`;

      if (!messageTemplate || existingMessageIds.has(messageId)) {
        return;
      }

      addAIMessage({
        id: messageId,
        time: event.time,
        ...messageTemplate,
      });
    });
  }, [addAIMessage, aiMessages, timeline]);

  useEffect(() => {
    latestMessageRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [aiMessages.length]);

  function handleSelectConversation(conversationId) {
    setActiveConversationId(conversationId);
    setIsHistoryOpen(false);
  }

  function buildSimulationSnapshot() {
    return {
      simulationStatus: simulation.simulationStatus,
      factoryStatus: simulation.factoryStatus,
      currentZone: simulation.selectedZone,
      currentRiskScore: simulation.riskScore,
      currentRiskLevel: simulation.currentRiskLevel,
      sensorValues: {
        gas: simulation.sensorData.gas,
        temperature: simulation.sensorData.temperature,
        pressure: simulation.sensorData.pressure,
        humidity: simulation.sensorData.humidity,
      },
      workersPresent: simulation.workersPresent,
      alerts: simulation.alerts,
      timeline: simulation.timeline,
    };
  }

  function createMessageId(prefix) {
    return `${prefix}-${Date.now()}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const question = message.trim();

    if (!question || isSending) {
      return;
    }

    const questionTime = getCurrentTime();
    setMessage("");
    setIsSending(true);
    addAIMessage({
      id: createMessageId("user"),
      role: "user",
      time: questionTime,
      title: "Supervisor",
      message: question,
    });

    try {
      const answer = await askGeminiCopilot({
        question,
        simulationSnapshot: buildSimulationSnapshot(),
      });

      addAIMessage({
        id: createMessageId("copilot"),
        role: "assistant",
        time: getCurrentTime(),
        severity: "Info",
        title: "SafeZone Copilot",
        message: answer,
      });
    } catch {
      addAIMessage({
        id: createMessageId("error"),
        role: "assistant",
        time: getCurrentTime(),
        severity: "Critical",
        title: "SafeZone Copilot",
        message: "Unable to contact AI.\n\nPlease try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <PageContainer
      title={assistantPageHeader.title}
      description={assistantPageHeader.description}
    >
      <button
        className={styles.mobileHistoryButton}
        type="button"
        aria-label="Open recent conversations"
        onClick={() => setIsHistoryOpen(true)}
      >
        <Menu size={18} strokeWidth={2.2} aria-hidden="true" />
        Recent Conversations
      </button>

      {isHistoryOpen ? (
        <button
          className={styles.drawerBackdrop}
          type="button"
          aria-label="Close recent conversations"
          onClick={() => setIsHistoryOpen(false)}
        />
      ) : null}

      <div className={styles.assistantLayout}>
        <ConversationList
          conversations={conversations}
          activeConversationId={activeConversationId}
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          onSelectConversation={handleSelectConversation}
        />

        <main className={styles.chatWindow} aria-label="AI Safety Assistant chat">
          <ChatHeader assistant={assistantStatus} />
          <section className={styles.messages} aria-label="Conversation messages">
            {aiMessages.length ? (
              aiMessages.map((message) => <MessageCard key={message.id} message={message} />)
            ) : (
              <p className={styles.emptyMessages}>No active safety messages.</p>
            )}
            {isSending ? (
              <div className={styles.typingIndicator} role="status" aria-label="SafeZone Copilot is typing">
                <span />
                <span />
                <span />
              </div>
            ) : null}
            <span ref={latestMessageRef} aria-hidden="true" />
          </section>
          <MessageInput
            disabled={isSending}
            message={message}
            onMessageChange={setMessage}
            onSubmit={handleSubmit}
            suggestions={suggestionQuestions}
          />
        </main>

        <InfoPanel
          info={{
            factoryStatus,
            selectedZone,
            currentRisk: currentRiskLevel,
          }}
          lastUpdated={currentTime}
        />
      </div>
    </PageContainer>
  );
}
