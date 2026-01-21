// import { IUser, QueryFilter, Usuario } from "@/infrastructure/interfaces/user";

// import { pool } from "./lib/mysql";

// export class UserService implements IUser {
//   db: any;
//   constructor() {
//     this.db = pool;
//   }
//   async getUsersMock({ offset = 0, state, name }: QueryFilter): Promise<any> {
//     try {
//       return null;
//       // let filteredUsers = mockAccounts.filter((user) => {
//       //   if (state && user.estado !== state) return false;

//       //   // Filtrado por dueño (cualquier coincidencia parcial)
//       //   if (name && !user.name.toLowerCase().includes(name.toLowerCase())) {
//       //     console.log(`Dueño no coincide: ${user.name} no contiene ${name}`);
//       //     return false;
//       //   }

//       //   return true;
//       // });

//       // const total = filteredUsers.length;
//       // const paginatedUsers = filteredUsers.slice(offset, offset + 10);

//       // return {
//       //   rows: paginatedUsers,
//       //   total,
//       // };
//     } catch (error) {
//       console.log("🚀 ~ PropService ~ getProps ~ error:", error);
//       return null;
//     }
//   }

//   async getUsers(): Promise<any> {
//     try {
//       const qry = `SELECT * FROM usuario`;
//       const [rows] = await this.db.query(qry);

//       if (!rows || rows.length === 0) {
//         return {
//           error: "NO_DATA",
//           msg: "No se encontraron Usuarios en la base de datos",
//         };
//       }

//       return { users: rows, status: "success" };
//     } catch (error) {
//       console.error("Error al obtener los Usuarios:", error);
//       return { error: "ERROR", msg: "Error al obtener las Usuarios de la DB" };
//     }
//   }

//   getUser(id: string): Promise<any> {
//     throw new Error("Method not implemented.");
//   }

//   // Este no va, se aplica el Register
//   async addUser(user: Usuario): Promise<any> {
//     try {
//       const {
//         nombre_usuario,
//         mail_usuario,
//         contrasena_usuario,
//         id_rol,
//         activo,
//       } = user;
//       console.log("🚀 ~ UserService ~ addUser ~ user:", user)

//       // Generar la fecha de creación en el servidor
//       const fecha_creacion = new Date();

//       const qry = `INSERT INTO usuario (nombre_usuario,
//         mail_usuario,
//         contrasena_usuario,id_rol,fecha_creacion,activo) VALUES (?,?,?,?,?,?)`;
//       const [res] = await this.db.query(qry, [
//         nombre_usuario,
//         mail_usuario,
//         contrasena_usuario,
//         id_rol,
//         fecha_creacion,
//         activo,
//       ]);

//       const newUser = res?.insertId;

//       if (!newUser) {
//         return {
//           error: "ERROR",
//           msg: "Error al guardar Usuario en DB",
//         };
//       }

//       return { newUser, status: "success" };
//     } catch (error) {
//       return { error: "ERROR", msg: "Error al guardar Usuario en DB" };
//     }
//   }
//   async updateUser(id: number, dataUser: any): Promise<any> {
//     try {
//       const { id_rol, activo } = dataUser;
//       const qry = `UPDATE usuario SET  id_rol = ?,  activo_usuario = ? WHERE id_usuario = ?`;
//       const [res] = await this.db.query(qry, [id_rol, activo, id]);
//       const updateOk = res.affectedRows;

//       return { updateOk, status: "success", msg: "Usuario actualizado" };
//     } catch (error) {
//       console.log("🚀 ~ UserService ~ updateUser ~ error:", error);

//       return { error: "ERROR", msg: "Error en db al actualizar Usuario" };
//     }
//   }

//   async deleteUser(id: number): Promise<any> {
//     try {
//       const qry = "DELETE FROM usuario WHERE id_usuario = ?";
//       let [result] = await this.db.query(qry, [id]);
//       const resp = result.affectedRows;
//       if (resp === 1) {
//         return { status: "success" };
//       } else {
//         return { error: "error", msg: "Error al eliminar Usuario en DB" };
//       }
//     } catch (error) {
//       console.log("🚀 ~ UserService ~ deleteUser ~ error:", error);

//       return { error: "error", msg: "Error al eliminar Usuario en DB" };
//     }
//   }
// }
