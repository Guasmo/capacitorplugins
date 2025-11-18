import { Injectable } from "@angular/core";
import { Filesystem, Directory, Encoding } from "@capacitor/filesystem";

@Injectable({
  providedIn: 'root'
})
export class fileSystemService {

  async writeSecretFile(fileName: string, content: string) {
    try {
      await Filesystem.writeFile({
        path: fileName,
        data: content,
        directory: Directory.Documents,
        encoding: Encoding.UTF8,
      });
      console.log('Archivo escrito correctamente');
      return { success: true, message: 'Archivo guardado' };
    } catch (error) {
      console.error('Error escribiendo archivo:', error);
      return { success: false, message: 'Error al guardar' };
    }
  }

  async readSecretFile(fileName: string): Promise<string> {
    try {
      const contents = await Filesystem.readFile({
        path: fileName,
        directory: Directory.Documents,
        encoding: Encoding.UTF8,
      });
      console.log("Contenido:", contents.data);
      // Asegurar que retorna string
      return typeof contents.data === 'string' ? contents.data : String(contents.data);
    } catch (error) {
      console.error('Error leyendo archivo:', error);
      return 'Error: Archivo no encontrado';
    }
  }

  async deleteSecretFile(fileName: string) {
    try {
      await Filesystem.deleteFile({
        path: fileName,
        directory: Directory.Documents,
      });
      console.log('Archivo eliminado');
      return { success: true, message: 'Archivo eliminado' };
    } catch (error) {
      console.error('Error eliminando archivo:', error);
      return { success: false, message: 'Error al eliminar' };
    }
  }

  async readFilePath(fileName: string): Promise<string> {
    try {
      const result = await Filesystem.getUri({
        path: fileName,
        directory: Directory.Documents,
      });
      console.log('URI del archivo:', result.uri);
      return result.uri;
    } catch (error) {
      console.error('Error obteniendo URI:', error);
      return 'Error obteniendo ruta';
    }
  }
}