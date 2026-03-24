import { IncomingMessage, ServerResponse } from "http";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { PodcastModel } from "../models/podcast-model";
import url from "url";

export const getListEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
    const urlString = req.url || "";
    const parsedUrl = url.parse(urlString, true);
    const podcastName = parsedUrl.query.p as string;

    const content: PodcastModel[] = await repositoryPodcast(podcastName);
    
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(content));
};