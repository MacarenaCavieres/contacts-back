import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({
    tableName: "contacts",
})
class Contact extends Model {
    @Column({
        type: DataType.STRING(200),
    })
    declare name: string;

    @Column({
        type: DataType.STRING(15),
    })
    declare phone: string;

    @Column({
        type: DataType.STRING(200),
    })
    declare email: string;

    @Column({
        type: DataType.STRING(20),
    })
    declare label: string;

    @Column({
        type: DataType.BOOLEAN(),
    })
    declare favorite: boolean;
}

export default Contact;
