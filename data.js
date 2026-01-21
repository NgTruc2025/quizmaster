export const quizData = [
  // --- MCQ ---
  {
    id: 1,
    type: 'MCQ',
    question: 'Phần mềm GIMP là phần mềm thuộc loại nào sau đây?',
    options: ['Phần mềm mã nguồn mở miễn phí', 'Phần mềm thương mại đắt tiền', 'Phần mềm chỉnh sửa video', 'Phần mềm soạn thảo văn bản'],
    correctIndex: 0
  },
  {
    id: 2,
    type: 'MCQ',
    question: 'Định dạng tệp mặc định của GIMP để lưu trữ đầy đủ các lớp (layers) và thông tin chỉnh sửa là gì?',
    options: ['.jpg', '.png', '.xcf', '.psd'],
    correctIndex: 2
  },
  {
    id: 3,
    type: 'MCQ',
    question: 'Để xuất ảnh ra định dạng JPEG hoặc PNG để sử dụng trên web, ta dùng lệnh nào?',
    options: ['File > Save', 'File > Save As', 'File > Export As', 'File > Open'],
    correctIndex: 2
  },
  {
    id: 4,
    type: 'MCQ',
    question: 'Công cụ nào sau đây dùng để di chuyển một vùng chọn hoặc một lớp?',
    options: ['Move Tool', 'Crop Tool', 'Scale Tool', 'Rotate Tool'],
    correctIndex: 0
  },
  {
    id: 5,
    type: 'MCQ',
    question: 'Hộp thoại nào dùng để quản lý các lớp (Layers) trong GIMP?',
    options: ['Tool Options', 'Layers Dockable', 'Undo History', 'Brushes'],
    correctIndex: 1
  },
  {
    id: 6,
    type: 'MCQ',
    question: 'Để thay đổi kích thước của hình ảnh, ta vào menu nào?',
    options: ['File', 'Edit', 'Image', 'View'],
    correctIndex: 2
  },
  {
    id: 7,
    type: 'MCQ',
    question: 'Công cụ Rectangle Select Tool dùng để làm gì?',
    options: ['Chọn vùng hình chữ nhật', 'Chọn vùng hình elip', 'Chọn vùng tự do', 'Chọn vùng theo màu sắc'],
    correctIndex: 0
  },
  {
    id: 8,
    type: 'MCQ',
    question: 'Trong GIMP, "Layer" có nghĩa là gì?',
    options: ['Một công cụ vẽ', 'Một lớp hình ảnh', 'Một bộ lọc màu', 'Một vùng chọn'],
    correctIndex: 1
  },
  {
    id: 9,
    type: 'MCQ',
    question: 'Biểu tượng "con mắt" bên cạnh lớp trong hộp thoại Layers có tác dụng gì?',
    options: ['Khóa lớp', 'Xóa lớp', 'Hiển thị/Ẩn lớp', 'Liên kết lớp'],
    correctIndex: 2
  },
  {
    id: 10,
    type: 'MCQ',
    question: 'Để cắt bỏ phần thừa của bức ảnh, ta dùng công cụ nào?',
    options: ['Clone Tool', 'Eraser Tool', 'Crop Tool', 'Text Tool'],
    correctIndex: 2
  },
  {
    id: 11,
    type: 'MCQ',
    question: 'Để quay hình ảnh một góc 90 độ, ta vào menu Image > Transform và chọn?',
    options: ['Flip Horizontally', 'Rotate 90° clockwise', 'Scale Image', 'Canvas Size'],
    correctIndex: 1
  },
  {
    id: 12,
    type: 'MCQ',
    question: 'Công cụ Text Tool dùng để làm gì?',
    options: ['Vẽ hình học', 'Chèn văn bản', 'Tẩy xóa', 'Hút màu'],
    correctIndex: 1
  },
  {
    id: 13,
    type: 'MCQ',
    question: 'Chế độ màu nào thường dùng cho ảnh hiển thị trên màn hình máy tính?',
    options: ['CMYK', 'RGB', 'Grayscale', 'Indexed'],
    correctIndex: 1
  },
  {
    id: 14,
    type: 'MCQ',
    question: 'Lệnh "Invert" trong menu Select dùng để làm gì?',
    options: ['Chọn tất cả', 'Bỏ chọn', 'Đảo ngược vùng chọn', 'Làm mờ vùng chọn'],
    correctIndex: 2
  },
  {
    id: 15,
    type: 'MCQ',
    question: 'Công cụ Fuzzy Select (Magic Wand) chọn vùng dựa trên yếu tố nào?',
    options: ['Hình dạng', 'Màu sắc tương đồng', 'Đường biên trơn', 'Kích thước'],
    correctIndex: 1
  },
  {
    id: 16,
    type: 'MCQ',
    question: 'Để hụt màu từ bức ảnh làm màu tiền cảnh (Foreground), ta dùng công cụ nào?',
    options: ['Bucket Fill Tool', 'Color Picker Tool', 'Gradient Tool', 'Pencil Tool'],
    correctIndex: 1
  },
  {
    id: 17,
    type: 'MCQ',
    question: 'Muốn làm mờ một vùng ảnh, ta có thể dùng nhóm bộ lọc (Filters) nào?',
    options: ['Noise', 'Blur', 'Enhance', 'Distorts'],
    correctIndex: 1
  },
  {
    id: 18,
    type: 'MCQ',
    question: 'Phím tắt Ctrl + Z trong GIMP dùng để làm gì?',
    options: ['Lưu ảnh', 'Sao chép', 'Hoàn tác (Undo)', 'Dán'],
    correctIndex: 2
  },
  {
    id: 19,
    type: 'MCQ',
    question: 'Độ trong suốt của một Layer được điều chỉnh bằng thông số nào?',
    options: ['Mode', 'Opacity', 'Lock', 'Size'],
    correctIndex: 1
  },
  {
    id: 20,
    type: 'MCQ',
    question: 'Để ghép hai ảnh vào nhau, ta thường sử dụng kỹ thuật nào?',
    options: ['Chỉ dùng một Layer', 'Sử dụng nhiều Layer', 'Xóa hết ảnh cũ', 'Dùng công cụ cắt'],
    correctIndex: 1
  },

  // --- TF ---
  {
    id: 21,
    type: 'TF',
    question: 'Phát biểu sau đây đúng hay sai về các định dạng tệp trong GIMP?',
    statements: [
      { text: 'Tệp .xcf có thể mở và chỉnh sửa các lớp (layer) về sau.', correct: true },
      { text: 'Tệp .jpg hỗ trợ lưu trữ các lớp và kênh alpha (trong suốt).', correct: false },
      { text: 'Lệnh "Save" trong GIMP luôn lưu mặc định dưới dạng .xcf.', correct: true },
      { text: 'Để có ảnh xem trên web, ta bắt buộc phải dùng lệnh "Export As".', correct: true }
    ]
  },
  {
    id: 22,
    type: 'TF',
    question: 'Về khái niệm Lớp (Layer) trong GIMP:',
    statements: [
      { text: 'Ta có thể thay đổi thứ tự chồng xếp của các lớp.', correct: true },
      { text: 'Một ảnh chỉ có thể chứa tối đa 3 lớp.', correct: false },
      { text: 'Xóa một lớp sẽ xóa vĩnh viễn dữ liệu điểm ảnh trên lớp đó.', correct: true },
      { text: 'Có thể ẩn một lớp mà không cần xóa nó.', correct: true }
    ]
  },
  {
    id: 23,
    type: 'TF',
    question: 'Phát biểu về các công cụ tạo vùng chọn (Selection Tools):',
    statements: [
      { text: 'Ellipse Select Tool chỉ chọn được hình tròn hoàn hảo.', correct: false },
      { text: 'Free Select Tool (Lasso) cho phép tạo vùng chọn bằng cách vẽ tự do.', correct: true },
      { text: 'Khi có vùng chọn, các thao tác chỉnh sửa chỉ tác động bên trong vùng chọn đó.', correct: true },
      { text: 'Không thể di chuyển vùng chọn sau khi đã tạo.', correct: false }
    ]
  },
  {
    id: 24,
    type: 'TF',
    question: 'Về việc chỉnh sửa ảnh cơ bản trong GIMP:',
    statements: [
      { text: 'Crop Tool giúp loại bỏ các phần thừa ở biên bức ảnh.', correct: true },
      { text: 'Scale Tool giúp thay đổi độ phân giải màn hình.', correct: false },
      { text: 'Ta có thể xoay (Rotate) một layer riêng biệt mà không xoay cả ảnh.', correct: true },
      { text: 'Công cụ Text luôn tạo ra một layer văn bản mới.', correct: true }
    ]
  }
];
