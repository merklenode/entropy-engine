import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const chaptersDirectory = path.join(process.cwd(), 'content/chapters');

// Ensure directory exists
if (!fs.existsSync(chaptersDirectory)) {
    fs.mkdirSync(chaptersDirectory, { recursive: true });
}

export type ChapterMetadata = {
    title: string;
    simulation?: string;
    order?: number;
    // Add other metadata fields as needed
};

export type Chapter = {
    slug: string;
    meta: ChapterMetadata;
    content: string; // The raw MDX content
};

export function getChapterSlugs() {
    return fs.readdirSync(chaptersDirectory)
        .filter(file => file.endsWith('.mdx'))
        .map(file => file.replace(/\.mdx$/, ''));
}

export function getChapter(slug: string): Chapter | null {
    const fullPath = path.join(chaptersDirectory, `${slug}.mdx`);
    
    if (!fs.existsSync(fullPath)) {
        return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        slug,
        meta: data as ChapterMetadata,
        content,
    };
}

export function getAllChapters(): Chapter[] {
    const slugs = getChapterSlugs();
    const chapters = slugs
        .map(slug => getChapter(slug))
        .filter((chapter): chapter is Chapter => chapter !== null)
        .sort((a, b) => (a.meta.order || 99) - (b.meta.order || 99));

    return chapters;
}
