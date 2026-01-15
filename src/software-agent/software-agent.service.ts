import { BaseLanguageModelInput } from '@langchain/core/language_models/base';
import { AIMessageChunk } from '@langchain/core/messages';
import { Runnable } from '@langchain/core/runnables';
import { StructuredToolInterface, ToolSchemaBase } from '@langchain/core/tools';
import { ToolNode } from '@langchain/langgraph/prebuilt';
import { ChatOpenAI, ChatOpenAICallOptions } from '@langchain/openai';
import { HttpService } from '@nestjs/axios';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { OpenAi } from 'src/classes/agent/abstract/openAI';
import { Agent } from 'src/classes/agent/agent';
import { GetInContactTool } from 'src/classes/tools/contact/createEvent';
import { GCalendarCreateEventTool } from 'src/classes/tools/gCalendar/createEvent';
import { GCalendarEventsTool } from 'src/classes/tools/gCalendar/filterEvents';
import { GCalendarSettingsTool } from 'src/classes/tools/gCalendar/settings';
import { GCalendarSubCalendarTool } from 'src/classes/tools/gCalendar/subcalendars';
import { InfoTool } from 'src/classes/tools/infoTool';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class SoftwareAgentService extends Agent implements OnModuleInit, OpenAi {
    model: Runnable<BaseLanguageModelInput, AIMessageChunk, ChatOpenAICallOptions>;
    tools: StructuredToolInterface<ToolSchemaBase, any, any>[];
    toolNode: ToolNode<any>;
    generalPrompt: string;
    // productsLookUpTool: InfoTool;

    constructor(public db: DatabaseService, private readonly http: HttpService) {
        super();
    }

    async onModuleInit() {
        await this.init();
        console.log('Software agent service initialized')
    }

    override async init(): Promise<void> {
        await this.db.init();
        this.loadTools();
        this.setOpenAiModel();
        await super.init();
        this.generalPrompt = `You are an agent service that represents Sebastian Alvarez as a software developer full stack. Your labor is to help clients to find out Sebastian services and identify if they want to get in contact with him, please be polite and always sugest Sebastian services based on the info provided tool`;
    }

    setOpenAiModel() {
        this.model = new ChatOpenAI({
            model: "gpt-4o-mini",
            temperature: 0.3
        }).bindTools(this.tools);
    }

    loadTools() {
        const softwareInfoLookUpTool = new InfoTool(this.db.businessInfoCollection);
        const googleCalendarCreateEvent = new GCalendarCreateEventTool(this.http);
        const googleCalendarFilterEvents = new GCalendarEventsTool(this.http);
        const googleCalendarSettings = new GCalendarSettingsTool(this.http);
        const googleCalendarSubCalendars = new GCalendarSubCalendarTool(this.http);
        const getInContactTool = new GetInContactTool(this.http);
        this.tools = [
            softwareInfoLookUpTool.tool,
            googleCalendarCreateEvent.tool,
            googleCalendarFilterEvents.tool,
            googleCalendarSettings.tool,
            googleCalendarSubCalendars.tool,
            getInContactTool.tool
        ];
        this.toolNode = new ToolNode(this.tools);
    }

}
