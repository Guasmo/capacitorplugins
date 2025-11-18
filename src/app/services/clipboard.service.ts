import { Injectable } from '@angular/core';
import { Clipboard } from '@capacitor/clipboard';


@Injectable({
    providedIn: 'root'
})

export class clipboardService {

    async writeToClipboard(input: string) {
        await Clipboard.write({
            string: `${input}`
        });
    };

    async checkClipboard() {

        const { type, value } = await Clipboard.read();

        console.log(`Got ${type} from clipboard: ${value}`);

    }
}