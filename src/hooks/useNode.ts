const useNode = () => {

    const insertNode = (tree: any, commentId: any, item: any) => {
        if (tree.id === commentId) {
            tree.items.push({ id: Date.now(), name: item, items: [] })
            return tree;
        }
        let latestNode = [];
        latestNode = tree.items.map((obj: any) => insertNode(obj, commentId, item))
        return { ...tree, items: latestNode };
    }

    const editNode = (tree: any, commentId: any, value: any) => {
        if (tree.id === commentId) {
            tree.name = value
            return tree;
        }
        tree.items.map((obj: any) => editNode(obj, commentId, value))
        return { ...tree };
    }
    const deleteNode = (tree: any, id: any) => {
        for (let i = 0; i < tree.items.length; i++) {
            if (tree.items[i].id === id) {
                tree.items.splice(i, 1)
                return tree;
            } else {
                deleteNode(tree.items[i], id)
            }
        }
        return tree;
    }

    return {
        insertNode, editNode, deleteNode
    }
}

export default useNode;