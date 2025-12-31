import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChartRenderer } from './components/ChartRenderer';
import { ChatInterface } from './components/ChatInterface';
import { ChartSwitcher } from './components/ChartSwitcher';
import { ExportModal } from './components/ExportModal';
import { INITIAL_DATA_STR, INITIAL_CHART_CONFIG } from './constants';
import { parseData, getBriefDataSummary } from './utils';
import { ChartConfig, ChatMessage, DataPoint, ChartType } from './types';
import { sendMessageToGemini, sendToolResponseToGemini, initializeChat } from './services/geminiService';
import { BarChart3, Database, Download, MessageSquare } from 'lucide-react';
import { DataPanel } from './components/DataPanel';

function App() {
  const [dataStr, setDataStr] = useState(INITIAL_DATA_STR);
  const [debouncedDataStr, setDebouncedDataStr] = useState(INITIAL_DATA_STR);
  const [data, setData] = useState<DataPoint[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [chartConfig, setChartConfig] = useState<ChartConfig>(INITIAL_CHART_CONFIG);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  
  const [isDataPanelOpen, setIsDataPanelOpen] = useState(true);
  const [isChatPanelOpen, setIsChatPanelOpen] = useState(true);
  const [dataSource, setDataSource] = useState<any>(null);

  const isUserUpdate = useRef(false);
  const isInitialMount = useRef(true);

  // Set initial panel state based on screen size
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 1024;
      if (isMobile) {
        setIsDataPanelOpen(false);
        setIsChatPanelOpen(false);
      } else {
        setIsDataPanelOpen(true);
        setIsChatPanelOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Debounce user input from the data editor
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedDataStr(dataStr), 1000);
    return () => clearTimeout(handler);
  }, [dataStr]);

  // Parse data whenever debounced string input changes
  useEffect(() => {
    try {
      const parsed = parseData(debouncedDataStr);
      setData(parsed);
      setParseError(null);
    } catch (e) {
      setParseError("Invalid Format. Please use valid JSON or CSV.");
    }
  }, [debouncedDataStr]);

  // Initial Chat Message
  useEffect(() => {
    const init = async () => {
      try {
        initializeChat();
        setMessages([{
          role: 'model',
          content: "Hello! I'm VizAI. Paste your data, or ask me to find data from the web (e.g. 'Plot the GDP of G7 countries')."
        }]);
      } catch (e) {
        setMessages([{
            role: 'model',
            content: "Welcome! To get started, please ensure your API Key is set in the environment."
        }])
      }
    };
    init();
  }, []);

  const handleSendMessage = useCallback(async (text: string, isSilent: boolean = false) => {
    if (!isSilent) {
      setMessages(prev => [...prev, { role: 'user', content: text }]);
    }
    setIsChatLoading(true);

    try {
      const dataSummary = getBriefDataSummary(data);
      let response = await sendMessageToGemini(text, dataSummary);
      let groundingMetadata = response.candidates?.[0]?.groundingMetadata;

      while (response.functionCalls && response.functionCalls.length > 0) {
        const functionResponses = [];
        for (const call of response.functionCalls) {
          if (call.name === 'updateChartConfig') {
            try {
              const newConfig = call.args as unknown as ChartConfig;
              if (newConfig.type && newConfig.xAxisKey && newConfig.yAxisKeysLeft) {
                  setChartConfig(prev => ({ ...prev, ...newConfig }));
                  functionResponses.push({ id: call.id, name: call.name, response: { result: "Chart updated successfully." } });
              } else {
                 throw new Error("Missing required config fields");
              }
            } catch (err) {
               functionResponses.push({ id: call.id, name: call.name, response: { error: "Failed to update chart: Invalid configuration provided." } });
            }
          } else if (call.name === 'updateData') {
             try {
                 const newData = call.args.data;
                 if (Array.isArray(newData)) {
                     isUserUpdate.current = false;
                     setDataStr(JSON.stringify(newData, null, 2));
                     if (groundingMetadata) {
                        setDataSource(groundingMetadata);
                     }
                     functionResponses.push({ id: call.id, name: call.name, response: { result: "Dataset updated successfully." } });
                 } else {
                     throw new Error("Data must be an array");
                 }
             } catch (err) {
                 functionResponses.push({ id: call.id, name: call.name, response: { error: "Failed to update data: Invalid format." } });
             }
          }
        }
        if (functionResponses.length > 0) {
           response = await sendToolResponseToGemini(functionResponses);
           groundingMetadata = response.candidates?.[0]?.groundingMetadata || groundingMetadata;
        } else {
          break; 
        }
      }
      if (response.text) {
        setMessages(prev => [...prev, { role: 'model', content: response.text, groundingMetadata }]);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsChatLoading(false);
    }
  }, [data]);

  // Auto-trigger AI analysis when user-edited data changes
  useEffect(() => {
    if (isInitialMount.current) {
        isInitialMount.current = false;
        return;
    }
    if (isUserUpdate.current) {
      handleSendMessage("The data has been updated. Analyze it and suggest the best visualization.", true);
      isUserUpdate.current = false;
    }
  }, [data, handleSendMessage]);

  const handleChartTypeChange = (newType: ChartType) => {
    setChartConfig(prev => ({ ...prev, type: newType }));
  };

  const handleDataChange = (value: string) => {
    isUserUpdate.current = true;
    setDataStr(value);
    setDataSource(null);
  }

  return (
    <>
      <div className="flex flex-col h-screen w-full bg-slate-950 text-slate-200 overflow-hidden">
        <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-4 md:px-6 shrink-0 z-20">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg shadow-lg shadow-primary-500/20">
                    <BarChart3 className="text-white" size={24} />
                </div>
                <h1 className="text-lg md:text-xl font-bold tracking-tight text-white">VizAI <span className="text-slate-500 font-normal hidden sm:inline">Designer</span></h1>
            </div>
            <div className="flex items-center gap-2">
                <button
                    title="Toggle Data Panel"
                    onClick={() => setIsDataPanelOpen(prev => !prev)}
                    className={`p-2 rounded-md transition-colors ${isDataPanelOpen ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                >
                    <Database size={18} />
                </button>
                 <button
                    title="Toggle Assistant"
                    onClick={() => setIsChatPanelOpen(prev => !prev)}
                    className={`p-2 rounded-md transition-colors ${isChatPanelOpen ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                >
                    <MessageSquare size={18} />
                </button>
            </div>
        </header>

        <main className="relative flex-1 flex overflow-hidden">
          {/* Chart Area */}
          <div className={`flex-1 transition-all duration-300 ease-in-out ${isChatPanelOpen ? 'lg:mr-[400px]' : 'mr-0'}`}>
              <div className="p-4 md:p-6 h-full w-full">
                  <div className="h-full w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-xl relative overflow-hidden flex flex-col">
                      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                      {data.length > 0 ? (
                          <>
                            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                              <ChartSwitcher 
                                currentType={chartConfig.type}
                                suggestedTypes={chartConfig.suggestedChartTypes || []}
                                onTypeChange={handleChartTypeChange}
                              />
                              <button
                                onClick={() => setIsExportModalOpen(true)}
                                title="Export as PNG"
                                className="p-2 rounded-md transition-colors text-slate-400 hover:text-white bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:bg-slate-700 flex items-center justify-center"
                              >
                                <Download size={16} />
                              </button>
                            </div>
                            <ChartRenderer data={data} config={chartConfig} />
                          </>
                      ) : (
                          <div className="h-full flex items-center justify-center text-slate-500">No valid data to display.</div>
                      )}
                  </div>
                </div>
          </div>

          {/* Data Panel */}
           <div className={`absolute bottom-0 left-0 h-[40vh] bg-slate-950/80 backdrop-blur-md border-t border-slate-800 transition-transform duration-300 ease-in-out z-10 ${isDataPanelOpen ? 'translate-y-0' : 'translate-y-full'} ${isChatPanelOpen ? 'w-full lg:w-[calc(100%-400px)]' : 'w-full'}`}>
                <DataPanel
                    value={dataStr}
                    onChange={handleDataChange}
                    error={parseError}
                    dataSource={dataSource}
                    onClose={() => setIsDataPanelOpen(false)}
                />
            </div>

          {/* Chat Panel */}
          <div className={`absolute top-0 right-0 h-full w-full max-w-md lg:w-[400px] bg-slate-950 border-l border-slate-800 transition-transform duration-300 ease-in-out z-20 ${isChatPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
              <div className="p-0 lg:p-4 h-full">
                <ChatInterface messages={messages} onSendMessage={handleSendMessage} isLoading={isChatLoading} onClose={() => setIsChatPanelOpen(false)} />
              </div>
          </div>
        </main>
      </div>
      
      <ExportModal 
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        data={data}
        config={chartConfig}
      />
    </>
  );
}

export default App;