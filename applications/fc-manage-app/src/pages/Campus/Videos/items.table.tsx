import type { Columns } from "../../../lib/Table";
import type { Video } from "../../../types";

export const VideosColumns: Columns<Video>[] = [
    {
        key: 'title',
        label: 'Titulo'
    },
]