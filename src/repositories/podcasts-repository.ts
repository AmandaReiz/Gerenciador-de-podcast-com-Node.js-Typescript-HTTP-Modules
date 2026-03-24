import fs from "fs";
import path from "path";
import { PodcastModel } from "../models/podcast-model";

const possiblePaths = [
    path.join(__dirname, "podcasts.json"),
    path.join(process.cwd(), "src", "repositories", "podcasts.json"),
    path.join(process.cwd(), "dist", "repositories", "podcasts.json"),
];

const pathData = possiblePaths.find((filePath) => fs.existsSync(filePath));

export const repositoryPodcast = async (podcastName?: string): Promise<PodcastModel[]> => {
    if (!pathData) {
        throw new Error("Arquivo podcasts.json nao foi encontrado.");
    }

    const language = "utf-8";
    
    const rawData = fs.readFileSync(pathData, language);
    let jsonFile: PodcastModel[] = JSON.parse(rawData);

    if (podcastName) {
        jsonFile = jsonFile.filter(p => p.podcastName === podcastName);
    }

    return jsonFile;
};
