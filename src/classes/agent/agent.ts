import { Annotation, AnnotationRoot, BinaryOperatorAggregate, StateGraph} from "@langchain/langgraph";
import { AIMessage, AIMessageChunk, BaseMessage, HumanMessage } from "@langchain/core/messages";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { DB } from "../db/db";
import { Runnable } from "@langchain/core/runnables";
import { ChatOpenAICallOptions } from "@langchain/openai";
import { BaseLanguageModelInput } from "@langchain/core/language_models/base";
import { StructuredToolInterface } from "@langchain/core/tools";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { DatabaseService } from "src/database/database.service";


export abstract class Agent {

    private graphState: AnnotationRoot<{ messages: BinaryOperatorAggregate<BaseMessage[], BaseMessage[]> }>;
    abstract db:DatabaseService;

    private app: any;

    abstract toolNode: ToolNode;
    abstract tools: StructuredToolInterface[];
    abstract model: Runnable<BaseLanguageModelInput, AIMessageChunk, ChatOpenAICallOptions>;
    abstract generalPrompt: string | undefined;


    constructor() { }


    protected async init() {
        this.setGraphStructure();
        const workflow = new StateGraph(this.graphState)
            .addNode("agent", this.initModel.bind(this))
            .addNode("tools", this.toolNode)
            .addEdge("__start__", "agent")
            .addConditionalEdges("agent", this.shouldContinue)
            .addEdge("tools", "agent");
        const checkPointer = this.db.checkPointSaver();
        this.app = workflow.compile({ checkpointer: checkPointer });
    }

    async call(query:string, thread_id:string) {
        const finalState = await this.app.invoke(
            { messages: [new HumanMessage(query)] },
            { recursionLimit: 15, configurable: { thread_id } }
        );
        const reply = finalState.messages[finalState.messages.length - 1].content;
        console.log(reply);
        return reply;
    }

    private setGraphStructure() {
        this.graphState = Annotation.Root({
            messages: Annotation<BaseMessage[]>({
                reducer: (x, y) => x.concat(y)
            })
        });
        return this;
    }

    private async initModel(state: typeof this.graphState.State) {
        if (!this.tools.length) {
            console.log('Is mandatory define the tools first');
            return;
        }
        const _prompt = ChatPromptTemplate.fromMessages(
            [
                [
                    "system",
                    `You are a humanized chatbot, very polite and very happy. Your role is to provide help to clients and when you don't feel helpful enough you can call assistance. You have access to the following tools: {tool_names}.\n{system_message}\nCurrent time: {time}.`
                ],
                new MessagesPlaceholder("messages")
            ]
        );
        const toolNames = this.tools?.map((t: any) => t.name ?? "unknown").join(", ") ?? "";
        const formattedPrompt = await _prompt.formatMessages({
            system_message: this.generalPrompt,
            time: new Date().toISOString(),
            tool_names: toolNames,
            messages: state.messages
        });
        const result = await this.model?.invoke(formattedPrompt);
        return { messages: [result] };
    }

    private shouldContinue(state: typeof this.graphState.State) {
        const messages = state.messages;
        const lastMessage = <AIMessage>messages[messages.length - 1];
        if (lastMessage.tool_calls?.length) {
            return "tools";
        }
        return "__end__";
    }

}